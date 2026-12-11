---
name: comparar-entrega-git
description: Usar al examinar qué trae una entrega entre dos revisiones Git explícitas y si se mantiene dentro de un conjunto de escritura permitido, con Git solo lectura y cobertura declarada. No usar para aprobar o integrar, para ejecutar pruebas o builds, ni cuando falten base, entrega o alcance.
---

## Qué hace

Describe y clasifica el contenido observable de una entrega mediante Git, sin
cambiar el árbol ni convertir el examen en aprobación. Contrasta rutas y diff;
no acepta mensajes de commit ni el informe del autor como evidencia del
contenido. Para interpretar un posible defecto, aplica `verificar-antes-de-veredicto`.

## Entrada requerida

- Repositorio explícito.
- Base y entrega explícitas; nunca sustituirlas por `main` o `HEAD` si no vienen dadas.
- Conjunto de escritura permitido, expresado como rutas o patrones concretos.
- Informe de la entrega, opcional, solo como guía de lectura.

Si falta base, entrega o conjunto de escritura, para y pide el dato. No deduzcas
el alcance a partir de los ficheros cambiados.

## Límites

Git solo lectura. No uses `checkout`, `reset`, `clean`, `restore`, `stash`,
`merge`, `commit`, `push`, `worktree`, `fetch`, ni cambios de rama o
configuración. No edites `apps/`, `data/` ni `backup/`. No consultes
la documentación interna sin petición expresa de asumir coordinación ni uses el
archivo `utils/` como norma vigente. No ejecutes pruebas, builds ni puertas:
quedan como comprobaciones pendientes, sin resultados supuestos.

## Procedimiento

1. Resuelve base y entrega a SHA completos con `git log -1 --format=%H <revisión> --`.
   Trabaja siempre con esos SHA y registra cualquier revisión que no pueda resolverse.
2. Comprueba con `git merge-base` y `git merge-base --is-ancestor <base> <entrega>`
   si la base es ancestro de la entrega. Informa también si la base de la rama
   efectiva no coincide con la base dada. No cambies de rama para averiguarlo.
3. Obtiene los commits del intervalo con `git log --format=... <base>..<entrega>`
   y el inventario con `git diff --name-status --find-renames <base> <entrega> --`.
   Los mensajes sirven para orientar la lectura, nunca para confirmar un cambio.
4. Clasifica cada ruta como A, M, D o R, distinguiendo expresamente los
   renombrados y su origen y destino. Compara todas las rutas con el conjunto de
   escritura; lista por separado las que quedan fuera. No las des por permitidas
   porque su contenido parezca inofensivo.
5. Examina el diff acotado con `git diff --find-renames <base> <entrega> -- <rutas>`.
   Lee las unidades necesarias en la revisión de entrega con `git show <sha>:<ruta>`
   cuando un fragmento no permita entender el cambio. Clasifica lo observado por
   tipo de cambio y por evidencia concreta, sin inferir comportamiento ejecutado.
6. Distingue riesgos observados de comprobaciones mecánicas pendientes. Un diff
   plausible no demuestra compilación, pruebas, compatibilidad ni comportamiento.
7. Si el diff supera lo examinable dentro del alcance dado, detén la lectura y
   declara cobertura parcial con el denominador de ficheros examinados frente al
   total del inventario. No lances exploración libre ni rellenes lo no leído.

Antes de inventar una medición adicional, usa `buscar-el-instrumento`; lee el
instrumento antes de invocarlo y declara qué mide y qué deja fuera.

## Salida

```
BASE: <SHA>
ENTREGA: <SHA>
ASCENDENCIA: <base de rama, relación de ascendencia y revisiones no resueltas>
FICHEROS EXAMINADOS: <examinados>/<total del inventario>, con rutas y clases A/M/D/R
FUERA DE ALCANCE: <rutas y regla del conjunto de escritura infringida>
RIESGOS OBSERVADOS: <hallazgo, ruta y evidencia del diff o del contenido leído>
COMPROBACIONES MECÁNICAS PENDIENTES: <pruebas, builds u otras medidas no ejecutadas>
NO PUDE VERIFICAR: <ficheros, afirmaciones o aspectos sin evidencia>
```

Una sección sin entradas lleva «ninguna identificada en lo examinado», nunca un
veredicto global. No emitas aprobación, recomendación de integración ni cambio
de estado. La salida es evidencia para quien decide.

## Parada

Para si falta una entrada obligatoria, una revisión no se resuelve, Git no puede
leer el intervalo, o el alcance exige ampliar el examen más allá de lo declarado.
