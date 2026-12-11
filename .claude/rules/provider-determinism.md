---
paths:
  - "services/agents/providers/**"
---

# Proveedores LLM: determinismo en el fallback

- Antes de invocar cualquier proveedor por `providerId`, verificar que
  está registrado (`this.providers.has(id)`). Nunca asumir registro
  incondicional, ni siquiera en mecanismos de carrera (`raceAgent`).
- Cascadas y carreras deben excluir candidatos no disponibles sin
  abortar el conjunto completo — un proveedor caído no debe tumbar
  a los demás candidatos válidos.