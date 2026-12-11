---
name: arranque-de-sesion
description: Usar al comenzar una sesión en este repositorio, antes del primer despacho a un agente de campo, y si ese despacho falla o solo aparecen agentes built-in en vez de los de zona. Confirma que cwd, memoria y agentes cargaron bien antes de operar.
---

## Qué hace

Confirma que la sesión opera desde la raíz del repositorio, con la memoria del
usuario cargada y los agentes de `.claude/agents/` disponibles para despacho.
Un despacho que falla, o una lista de solo agentes built-in, son síntomas de
arranque — no del agente despachado ni de su spec.

## Procedimiento

1. **Confirma el cwd.** Debe ser la carpeta que contiene `CLAUDE.md` y
   `.claude/` directamente, no su carpeta padre. Comprobación práctica:
   los agentes de zona (`varios ficheros`) aparecen disponibles para
   despacho — si solo ves agentes built-in, el cwd está mal.
2. **Confirma que la memoria cargó.** Revisa que el contenido de
   `MEMORY.md` del usuario esté presente en el contexto de arranque de la
   sesión.
3. **Solo si la sesión ha asumido el rol de coordinador por petición
   explícita del usuario:** lee la documentación interna primero,
   y sigue sus punteros en orden: qué hay que hacer → qué se hizo y qué se
   descartó → mapa de bloques. Cualquier otra sesión —y todo sub-agente—
   se salta este paso: la documentación interna es dominio exclusivo del
   coordinador y no se consulta sin esa petición.
4. **Mira `git status` antes de tocar nada.** Distingue lo que ya venía
   sin commitear de lo que produce esta sesión, para no atribuirte
   cambios ajenos ni perder de vista los propios.
5. **No asumas que una skill nueva necesita reinicio.** A diferencia de los
   agentes de `.claude/agents/`, las skills de `.claude/skills/` quedan
   disponibles de inmediato dentro de la misma sesión. Si un despacho a un
   agente de campo falla tras crearlo, sí puede requerir sesión nueva
   (paso 1); si es una skill la que no parece activarse, el problema más
   probable es su `description` (disparador por síntoma), no falta de
   reinicio.
