---
name: cierre-de-despacho
description: Usar en la sesión coordinadora (rol que solo se asume a petición del usuario) al recibir el informe de un agente o supervisor despachado, antes de seguir el hilo; y en cualquier sesión tras mudar, fusionar o reorganizar documentación. Asegura que el informe llegue a disco y que las referencias por línea o conteo sigan valiendo.
---

## Qué hace

Cierra un despacho o una mudanza documental verificando dos cosas: que lo
informado llegó a disco, y que lo que apuntaba a los documentos sigue
apuntando. Un informe que solo vivió en el chat se pierde con la sesión; y una
cita por número de línea sobrevive a la mudanza que movió su documento —
apuntando a otro párrafo.

## Procedimiento

1. **Todo informe que vuelve aterriza en disco antes de que el hilo
   avance.** Si quien debe escribirlo es otro agente y no tú, despáchalo
   para que lo escriba antes de continuar con lo siguiente — no lo dejes
   pendiente «para después».
2. **Verifica que el destino creció de verdad.** Lee el archivo o el diff
   resultante; no te fíes de que el agente reporte «hecho» o «escrito».
3. **Corre `npm run verify:docs` después de que la mudanza documental
   termine por completo, nunca a mitad de una pasada** — a mitad de una
   reorganización el resultado es ruido, no distingue enlaces rotos de
   enlaces todavía-por-mover.
4. **Compara el conteo de salida del linter con el de antes de la
   mudanza.** Si sube, la mudanza rompió punteros en vez de arreglarlos.
5. **Tras cualquier mudanza, re-verifica antes de usarla toda cita por
   número de línea** a un documento que se movió — el número que citabas
   puede ya apuntar a otro párrafo.
