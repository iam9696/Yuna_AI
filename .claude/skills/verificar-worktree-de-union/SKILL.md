---
name: verificar-worktree-de-union
description: Usar antes de medir una entrega en un worktree de unión para censar limpieza, borrados, junctions, fin de línea y señales locales de corrida viva. No usar para reparar el worktree, crear junctions, detener procesos, ejecutar pruebas ni sustituir el contraste posterior de comparar-entrega-git.
---

## Qué hace

Aplica un checklist corto y determinista antes de medir. Informa del estado
observado y para si falta una condición; no prepara ni repara el entorno. Después,
si procede, se usa `comparar-entrega-git` con base, entrega y alcance explícitos.

## Entrada requerida

- Ruta explícita del worktree y repositorio al que pertenece.
- Corpus o conjunto de rutas sobre el que se medirá EOL.
- Fuente local declarada para comprobar si hay una corrida viva, si existe.

No uses `HEAD` ni el directorio actual como sustituto del worktree dado. Si no se
declara cómo comprobar la corrida, declara esa comprobación no verificada.

## Límites

Solo lectura. No crees ni borres ficheros o junctions, no uses comandos Git que
cambien árbol, índice, ramas o configuración, y no detengas procesos. No ejecutes
pruebas, builds, corridas ni puertas. No edites `apps/`, `data/` ni `backup/`.
No consultes la documentación interna sin rol explícito ni uses `utils/` archivado como
norma. Lee «puertas de union» (scripts) antes de citarlo: es una
puerta posterior que escribe salidas y modifica un fichero generado, no este
checklist de solo lectura.

## Procedimiento

1. Comprueba que la ruta dada es un worktree del repositorio esperado con comandos
   Git de solo lectura. Registra su identidad sin cambiar de rama.
2. Ejecuta `git -C <worktree> status --short` y conserva el inventario completo.
   Cuenta los borrados rastreados cuyas dos primeras columnas son exactamente
   espacio y `D` (`^ D`). No los confundas con borrados ya preparados en el índice.
3. Comprueba la existencia de los dos junctions esperados: `<worktree>/node_modules`
   y `<worktree>/services/agents/gateway/`. Examina el
   tipo de enlace y su destino sin modificarlos; una carpeta cualquiera no se reporta
   como junction confirmado.
4. Ejecuta `git -C <worktree> ls-files --eol -- <corpus>` y conserva el denominador:
   rutas examinadas frente al total del corpus solicitado. Distingue atributos del
   índice y del árbol; no reduzcas el resultado a un porcentaje sin conteos.
5. Consulta solo la fuente local declarada para una corrida viva. No mates procesos,
   no liberes cerrojos y no infieras que no hay corrida porque falte un fichero.
6. Los worktrees bajo `Temp/` pueden perder ficheros: enumera el inventario rastreado
   y los borrados antes de cualquier medición. Si hay borrados o diferencias de
   inventario no explicadas por la entrada, para y declara la medición bloqueada.
7. Usa `buscar-el-instrumento` antes de añadir una medición no cubierta. No ejecutes
   la puerta de unión como sustituto del checklist.

## Salida

```
LIMPIO | SUCIO | NO CONFIRMADO
borrados: <N>/<entradas de status examinadas>
junction raíz: sí | no | no confirmado
junction MC: sí | no | no confirmado
EOL: lf | crlf | mixto | no confirmado — <rutas examinadas>/<total solicitado>
CORRIDA VIVA: sí | no | no confirmada — <fuente local consultada>
AVISOS: <borrados, rutas, destinos, EOL y límites observados>
```

Marca exactamente un estado general. `LIMPIO` exige todas las condiciones pedidas
comprobadas y sin avisos bloqueantes; en otro caso `SUCIO` o `NO CONFIRMADO`.
Una ausencia de entradas nunca equivale a éxito.

## Parada

Para ante worktree incorrecto, borrados o inventario inesperado, junction ausente,
EOL incompatible con lo requerido, corrida viva o imposibilidad de confirmar una
condición necesaria. Informa y no repares. Las pruebas y builds quedan pendientes.
