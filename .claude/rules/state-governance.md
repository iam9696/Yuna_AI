---
# Globs de carpeta a propósito: los ficheros de estado se mueven entre
# subcarpetas y una ruta literal deja de casar en silencio.
# Se amplía el glob, no se persigue el fichero.
paths:
  - "services/agents/runtime/"
  - "services/agents/runtime/"
  - "services/agents/schemas/**"
  - "services/agents/registry/**"
  - "services/agents/engine/**"
---

# Gobernanza de estado (transversal)

El estado del workflow NUNCA se infiere de contenido probabilístico (LLM).
Toda transición pasa por validación determinista antes de comprometerse.

- Cambios en `StateRepository.commitTransition()` deben preservar el
  versionado monótono de `ecosystemVersion` entre reinicios del proceso.
- **La admisión y la promoción son decisiones distintas; no comparten
  autoridad.** La ADMISIÓN — qué artefacto entra en el conjunto que se
  comprime y se compromete en Layer 3 — la decide
  «state validator» (runtime): un
  `REJECTED` va a rechazados; un `UNKNOWN` no entra en ninguna de las dos
  listas (hallazgo `UNRECOGNIZED_VERDICT`, severidad `WARNING`, que no baja
  `valid`); y del conjunto admitido solo lo `APPROVED` llega a Layer 3 —
  «knowledge compressor» (engine) descarta el resto, así que un
  `CONDITIONAL` entra en el conjunto admitido pero no llega a Layer 3 y un
  `UNKNOWN` ni siquiera entra. Ningún otro módulo debe replicar esa lógica
  de admisión. La PROMOCIÓN — qué trabajo pasa al siguiente nivel — no la
  decide el validador: es papel de la identidad gate (hoy, el QA de capítulo
  y el gate del Macro), que juzga el trabajo de su nivel y decide
  remediación y terminación, nunca la admisión de artefactos.
- **Tres `UNKNOWN` no comparten semántica.** El del artefacto
  (`ArtifactStatus`): una salida bien formada cuyo veredicto no está entre
  las opciones enumeradas del contrato de su fase — clasificación
  determinista del sistema («artifact schema» (schemas)), nunca una
  respuesta del modelo; no bloquea la fase:
  `WorkflowStateMachine::evaluateTransition` lo avanza como un
  `CONDITIONAL` y los dos schedulers dejan su fila en el cubo
  (`conditional_reevaluations.jsonl`, `INACTIVE` con el valor leído como
  campo negativo). El de la coherencia del Quality
  Gate: «gate sin veredicto real» (fallo de llamada o eco de plantilla). El
  del estado final de corrida `COMPLETED_WITH_UNKNOWN_GATE`. Ninguno se
  recodifica entre sí.
- Fail-Fast estructural: bloquea la materialización solo un `ERROR` de la
  validación determinista (`ValidationReport.valid === false`), nunca el
  veredicto de un generador LLM.
- `Overall Coherence: FAIL` del Quality Gate es **señal, no veto**. Lo que
  hace el runtime con él:
  - El artefacto `QUALITY_GATE_FINAL` se persiste `APPROVED` con
    `rejection: null`; el veredicto viaja íntegro en `rawContent`
    («scheduler» (runtime), ídem
    «scheduler via»).
  - «state validator» lo registra como
    `QUALITY_GATE_COHERENCE_FAIL` con severidad `WARNING`; no pone
    `valid: false`.
  - Dispara remediación, no corte: un único rework desde
    `Earliest Remediation Phase` si `enableAutoRemediation`; el estado final
    es `COMPLETED_WITH_UNRESOLVED_DEBT`, no `HALTED`
    (`scheduler.ts::runWorkflowInternal`). En Book, solo un FAIL sustanciado
    («gate severity» (engine)) entra al bucle de rework.
  - En Book el veredicto es asesor para la terminación cuando la cobertura
    es computable; sin `requirements.json` rige el criterio legacy, donde
    `FAIL` o `UNKNOWN` terminan en `BOOK_HALTED` al final de la corrida
    («termination criterion» (engine)).
  - El veredicto conserva su valor (`FAIL`); no se recodifica a ningún
    `UNKNOWN`. El `UNKNOWN` de la coherencia del gate es otro tipo que el
    `UNKNOWN` del artefacto y que `COMPLETED_WITH_UNKNOWN_GATE`.
  - *Coste de devolverle el veto:* un generador decide la materialización
    y la autoridad operativa pasa a la zona probabilística.
