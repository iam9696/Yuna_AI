# Yuna_AI
Framework LLM multiagente: el modelo genera, el sistema decide

# Framework multiagente para generación, verificación e integración de software

Proyecto personal de arquitectura e ingeniería de sistemas de IA.
**TypeScript · Node.js · Next.js · APIs de LLM · Modelos locales**

*[English version](README.md)*

---

## Qué es

Una plataforma que coordina varios agentes basados en modelos de lenguaje para llevar un proyecto de software desde la idea hasta el código verificado. Cubre descubrimiento, arquitectura, planificación, construcción y control de calidad.

La premisa de diseño es sencilla: **el modelo genera, el sistema decide**. Lo que produce un LLM es una propuesta, y antes de convertirse en estado del proyecto pasa por validación determinista: parsers, compiladores, tests, builds y reglas explícitas. Ningún modelo certifica su propio trabajo.

## Qué problema resuelve

Los agentes LLM son buenos generando y poco fiables gobernándose a sí mismos. Cuando una cadena de agentes construye software real, los fallos típicos son estos:

- salidas con forma incorrecta que se aceptan igual;
- contexto de más o de menos en cada llamada;
- trabajo que se pierde o se duplica al reintentar;
- decisiones que nadie puede atribuir ni revisar después.

Este framework trata esos fallos como problemas de ingeniería, con reglas, contratos y trazas, y no como problemas de prompt.

## Capacidades principales

### Orquestación de agentes
- Ejecución por fases con roles especializados, reintentos y devolución del trabajo a la fase responsable cuando una revisión lo rechaza.
- Revisión en dos capas: revisión semántica con jueces LLM, y verificación objetiva con compilador, linter, tests y build.
- Puertas de calidad por unidad de trabajo y por proyecto completo.

### Composición de prompts y conocimiento
- Prompts compuestos por piezas en lugar de prompts monolíticos. Cada pieza responde a una sola pregunta (rol, dominio, tecnología, modo de trabajo, estado de la ejecución) y se combina según la tarea.
- Unidades de conocimiento atómicas y verificables, con su regla, quién la comprueba y su fuente citada. Solo se cargan las que la tarea necesita.
- Activación por reglas de áreas especializadas a partir de los requisitos del proyecto, con la causa de cada activación registrada.

### Proveedores y modelos
- Enrutado entre proveedores de pago, gratuitos y modelos locales, con escalado según la dificultad de cada llamada.
- Control de gasto con un techo por ejecución.
- Arquitectura orientada a privacidad: separación entre datos sensibles y exportables, con la opción de procesarlos en local para reducir lo que se envía a proveedores externos.

### Trazabilidad y estado
- Cada artefacto generado se puede rastrear hasta el requisito que lo pidió, la ejecución que lo produjo y la versión del sistema que lo validó. Los huecos y las referencias sin resolver se detectan.
- Concurrencia y recuperación: bloqueos con propietario, escrituras atómicas, operaciones idempotentes y reanudación sin duplicar trabajo ni mezclar ejecuciones.
- Análisis estático del código generado sobre su árbol sintáctico, para dar a cada agente el contexto que le corresponde.

### Ejecución controlada
- Herramientas externas lanzadas sin shell, con binarios resueltos desde el propio proyecto y rutas validadas.
- Separación estricta entre el contenido generado, su verificación y su publicación.

## Ingeniería del propio desarrollo

El framework se desarrolla con el mismo enfoque que aplica a sus agentes.

- **Pipeline de integración para flujos agénticos.** Varios agentes de desarrollo trabajan en paralelo, cada uno en una rama aislada y con un conjunto de ficheros acotado. Sus entregas se integran tras una batería de puertas en serie: typecheck, reproducción de resultados, paridad, regresión de corpus y una suite de más de 7.800 pruebas automatizadas.
- **Entorno de trabajo perimetrado.** Copias de trabajo aisladas, zonas del repositorio con responsable definido y estado de ejecución que solo escribe el sistema, nunca a mano.
- **Instrumentos de medición.** Detectores deterministas que convierten un defecto encontrado una vez en una comprobación repetible, cada uno validado con su control negativo.
- **Evaluación reproducible.** Datos de prueba congelados, proveedores simulados, reproducción del corpus y comparación de cada métrica contra la versión del sistema que la produjo.
- **Flujos reutilizables para asistentes de IA.** Procedimientos estandarizados de verificación, encargo, integración y diagnóstico, y memoria persistente entre sesiones.
- **Observabilidad.** Consola local de inspección de ejecuciones y un panel que detecta caídas, bucles y saturación en las sesiones de agentes.
- **Gobierno documental.** Un contrato operativo por módulo, un registro de decisiones con su porqué, y la regla de que el código lleva solo código.

## Arquitectura, a vista de pájaro

```mermaid
flowchart LR
    R[Requisitos] --> C[Composición del contexto]
    C --> A[Agentes LLM]
    A --> V{Validación determinista}
    V -- rechazo con motivo --> A
    V -- aprobado --> E[(Estado del proyecto)]
    E --> Q[Control de calidad]
    Q -- deuda detectada --> A
    Q --> P[Código verificado]
```

El sistema se divide en dos zonas:

| Zona | Qué hace | Qué no hace |
|---|---|---|
| **Generativa** | Propone contenido: análisis, diseño, planes, código, revisiones | Nunca decide el estado ni las transiciones |
| **Determinista** | Valida, persiste, decide transiciones y registra evidencias | Nunca se sustituye por el juicio de un modelo |

## Contenido del repositorio

| Carpeta | Qué hay |
|---|---|
| `services/agents/` | Los módulos del framework. Salvo `prompts/` y el mapa de `docs/`, cada módulo solo trae un `CLAUDE.md` con su número de ficheros y de líneas: el código no es público. |
| `services/agents/prompts/` | El corpus de prompts por ejes: piezas cortas, cada una con sus contratos verificables y su fuente, que se combinan según la tarea en lugar de un prompt monolítico por fase. |
| `.claude/agents/` | Los agentes especializados que trabajan sobre el proyecto, cada uno con su zona y sus límites. |
| `.claude/skills/` | Procedimientos reutilizables para asistentes de IA: verificación, integración, diagnóstico. |
| `.claude/rules/`, `.claude/hooks/`, `CLAUDE.md` | Las reglas del repositorio y un hook que impide editar a mano el estado de ejecución. |
| `services/agents/docs/MAPA_BLOQUES.md` | El método de mapeo de la arquitectura por bloques, con su contenido anonimizado. |
| `scripts/visor-3d/` | Visor 3D de la arquitectura (React + Three.js), con los datos anonimizados. |

## Estado

El proyecto está en desarrollo activo y el código fuente no es público. Este repositorio recoge una parte seleccionada: el corpus de prompts, los agentes y sus reglas, y herramientas de visualización.

## Stack

TypeScript · Node.js · Bun · Next.js · Git avanzado (worktrees, integración por lotes) · APIs de LLM (Anthropic, NVIDIA NIM, compatibles con OpenAI) · Ollama · Python · NetworkX

## Licencia

Todos los derechos reservados. Están protegidos los textos, la estructura del corpus de prompts (su taxonomía de ejes, la disposición de cada pieza y el esquema de los contratos) y el corpus como base de datos. Se pueden ver y estudiar piezas sueltas; no se permite reproducir ni reimplementar la estructura, extraer el corpus ni la minería de textos y datos para aprendizaje automático. Ver [`LICENSE`](LICENSE).

## Contacto

