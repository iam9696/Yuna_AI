# Visor 3D

Visor de arquitectura de solo lectura: las piezas del sistema se colocan en láminas por capa, con sus conexiones y recorridos animados. Los datos de este repositorio están anonimizados: los nombres y descripciones de las piezas se han sustituido.

## Uso

```bash
npm ci
npm run dev        # servidor de desarrollo (http://localhost:5180)
npm test           # pruebas
npm run build      # salida estática en dist/
```

Requiere Node.js 20.19+ y un navegador con WebGL.

## Controles

- Capas (panel izquierdo): interruptor y opacidad por capa, aislado y presets. Bucles y recorridos con reproducción paso a paso.
- Vistas: `R` isométrica, `P` planta, `L` alzado, `F` encuadrar selección, `E` láminas fusionadas o explotadas, `Esc` soltar selección.
- Separación continua de láminas, apertura local y plano de corte desplazable.
- «Copiar estado» guarda la vista en el hash de la URL.

Stack: React 19, Three.js con React Three Fiber, Vite y TypeScript.
