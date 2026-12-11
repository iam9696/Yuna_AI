# Technology: Phaser

Constraints for work using Phaser:
- In Phaser 3, create objects that use queued scene assets after the Loader has completed those assets, normally in create after preload.
- Convert Phaser 3 Scene.update delta from milliseconds to seconds when multiplying a rate expressed per second.
- Remove Phaser 3 scene-owned listeners on external emitters when the scene shuts down.
- Enable a Phaser 3 Arcade Physics body on each object before using Arcade body operations on it.
