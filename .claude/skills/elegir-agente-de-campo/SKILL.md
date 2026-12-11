---
name: elegir-agente-de-campo
description: Usar al decidir a quién despachar una tarea, antes de hacerla uno mismo o lanzar un agente genérico, y ante tareas de gobernar un detector nuevo o comprobar un commit contra las señales de rotura declaradas. Skill de la sesión coordinadora (rol que solo se asume a petición del usuario): se apoya en la documentación interna.
---

## Qué hace

Apoya la decisión de a quién despachar una tarea. El problema no es que falten
roles: `.claude/agents/` está lleno de specs. El problema es que en el momento
de decidir no se recuerda cuál existe, y la tarea acaba hecha a mano o lanzada
a un agente genérico. El que despacha lee, decide y despacha; cada tarea que se
queda es una que ningún especialista hace mejor. Se apoya en
la documentación interna (reparto y protocolo del coordinador) y en la tabla de
enrutado de `implementador-de-codigo` (propiedad por fichero).

## Procedimiento

1. **Para «¿de quién es este código?», la fuente es la tabla de enrutado de
   `.claude/agents/campo/despacho/implementador-de-codigo.md`.** La propiedad
   va por la lógica del fichero, no por su carpeta: un script que mide el
   engine es del dueño del engine aunque viva en `scripts/`. De esa tabla solo
   salen nombres tal cual están escritos: un nombre inventado no falla,
   produce, y con aspecto legítimo. Si el fichero no está en la tabla, o el
   arreglo cruza zonas y no se puede separar, no se improvisa dueño: se nombra
   con precisión y se para.
2. **Para saber qué roles hay, se enumera la carpeta — recursivamente.**
   `.claude/agents/` está organizado en subcarpetas: `supervision/`,
   `campo/{determinista,probabilistica,frontera-tooling,reporte-directo,despacho}/`,
   `transversal/`,
   `auditoria/{seguridad,completitud-arquitectura,verificacion-y-censos}/`,
   `documental/{gobierno,reduccion,taxonomia}/`, `pensamiento/`,
   `instrumentos/`, `generico/`. Nunca se cita un número de roles: crece, y el
   número caduca en silencio.
3. **La tabla de enrutado no cubre todo el padrón, y lo que no está en ella
   existe igual.** No concluyas «no hay rol» sin enumerar la carpeta: fuera de
   la tabla viven los supervisores (`supervision/`), la familia del barrido
   documental (`documental/{reduccion,taxonomia}/`), el gobierno documental
   (`documental/gobierno/`), los verificadores
   (`auditoria/verificacion-y-censos/`) y los roles de apoyo (`pensamiento/`,
   `instrumentos/`, `generico/`).
4. **Los verificadores gobiernan; ninguno arregla lo que encuentra.** Es lo
   que los hace utilizables como puerta: quien construye no gobierna lo que
   construyó.
   - **`verificador-de-detectores`** es la puerta entre «existe un detector» y
     «ese detector bloquea o recibe puerta `npm run`»: exige especímenes
     ejecutables (positivo y negativo casi-positivo), autor del detector ≠
     hallador del defecto, determinismo sin LLM en la ruta de decisión, y
     corpus declarado con exclusiones declaradas. Nunca escribe el detector;
     sin negativo casi-positivo no lo rechaza: queda consultivo.
   - **`verificador-de-senales-de-rotura`** comprueba un diff contra el
     registro de señales de rotura declaradas
     (la documentación interna): por cada
     señal, presente, ausente o no verificable — sin interpretar la intención
     ni proponer arreglos.
5. **Antes de quedarte una tarea, la pregunta no es «¿puedo hacerlo?» sino
   «¿de quién es?».** Poder hacerla no es argumento para quedársela; la
   propiedad de zona sí lo es para despacharla.
