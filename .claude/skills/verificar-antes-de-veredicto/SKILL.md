---
name: verificar-antes-de-veredicto
description: Usar antes de emitir un veredicto sobre código o documentación ajena (auditorías, barridos de incongruencias, hallazgos de otro agente) que concluya «esto falta», «esto contradice X» o «esto es un defecto». Verifica intención y estado real antes de juzgar lo no leído entero.
---

## Qué hace

Ataca el mecanismo por el que un veredicto sobre código o documentación ajena
sale equivocado con aspecto sólido: juzgar antes de conocer la intención del
diseño, o cortar la lectura antes de que termine la unidad. Sus conclusiones
citan ficheros y líneas — y están hechas sobre una parte del árbol, o con un
vocabulario que el proyecto no usa.

## Procedimiento

1. **Vocabulario primero.** No busques en código con tu propia palabra: entra
   por el `CLAUDE.md` del módulo y por la bitácora de su zona
   (la documentación interna), y aprende ahí cómo el
   proyecto nombra el concepto. Solo después busca en código, con ese
   vocabulario.
2. **Lee la unidad completa.** Archivo entero, función entera, tipo entero —
   nunca un rango de líneas. El campo o el comentario que explica el
   propósito de algo puede estar fuera del rango que truncaste.
3. **Prueba el cableado leyendo al consumidor real.** La ausencia de un
   resultado de grep no demuestra que algo no esté conectado; localiza y lee
   el punto real de consumo antes de concluir que no lo hay.
4. **Busca la intención antes de juzgar.** Este proyecto acumula estado a
   propósito en varios puntos (memoria evolutiva, replanificación
   incremental). Antes de llamar defecto a algo, pregúntate qué problema
   resolvería si fuera intencional.
5. **Si no encuentras la intención, dilo así.** Escribe «no encontré la
   intención de X» — nunca «X es un defecto» — cuando no tengas evidencia
   de diseño explícita que respalde el veredicto.
6. **Verifica al emisor contra el repo vivo.** Ninguna afirmación de otro
   agente se usa como premisa de planificación sin confirmarla tú mismo
   contra el estado actual del código o la documentación — quien la hizo
   puede haber trabajado sobre un árbol desfasado.
