# Technology: PixiJS review

The work is defective when:
- The renderer or canvas is accessed before PixiJS 8 Application.init has completed.
- An asset requested through PixiJS Assets.load is used before the load promise resolves.
- A PixiJS 8 ticker callback treats its Ticker argument as a numeric delta.
- Destroying one PixiJS display object also destroys a texture still used by another.
