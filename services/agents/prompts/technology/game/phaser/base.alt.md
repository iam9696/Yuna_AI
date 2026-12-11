# Technology: Phaser

Constraints for work using Phaser:
- Use Phaser 3 queued scene assets only after their Loader completion, normally from create following preload.
- Divide Phaser 3 Scene.update delta by one thousand before applying a per-second rate.
- On Phaser 3 scene shutdown, detach that scene's listeners from emitters outside its lifecycle.
- Give each Phaser 3 object an Arcade Physics body before invoking operations that require that body.
