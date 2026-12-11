# Technology: PixiJS

Constraints for work using PixiJS:
- Use a PixiJS 8 application's renderer and canvas only after Application.init resolves.
- Consume assets requested through PixiJS Assets.load only after its promise resolves.
- Treat the PixiJS 8 ticker callback argument as a Ticker and obtain elapsed values from deltaTime or deltaMS.
- Do not destroy a shared PixiJS texture with one display object while another display object still uses it.
