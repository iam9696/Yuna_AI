# Technology: PixiJS

Constraints for work using PixiJS:
- In PixiJS 8, await Application.init before accessing the application's renderer or canvas.
- Await PixiJS Assets.load before using the assets it loads.
- In PixiJS 8, read deltaTime or deltaMS from the Ticker object passed to a ticker callback instead of treating the callback argument as a number.
- Keep a shared PixiJS texture alive while any remaining display object uses it; exclude that texture from an individual object's destroy operation.
