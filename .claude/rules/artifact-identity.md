---
paths:
  - "services/agents/engine/**"
  - "services/agents/schemas/**"
---

# Identidad de artefactos: evitar colisiones por nombre

Cualquier función de identidad (`deriveAssetId`, hashes de artefactos,
claves de caché) debe incluir un componente que distinga contexto real
(chapterId, domain, phaseId) además del nombre — nunca nombre a solas.

Coste: dos capítulos/dominios con el mismo título (frecuente con headers
de OUTPUT FORMAT fijos) colisionan en el mismo identificador y uno
sobrescribe al otro en silencio.

Historia → la bitácora de book orchestration engine.