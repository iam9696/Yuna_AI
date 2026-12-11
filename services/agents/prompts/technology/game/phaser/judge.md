# Technology: Phaser review

The work is defective when:
- A Phaser 3 object consumes a queued asset before its Loader completion.
- A per-second rate is multiplied directly by Phaser 3 Scene.update delta in milliseconds.
- An external emitter retains listeners belonging to a shut-down Phaser 3 scene.
- An Arcade body operation targets a Phaser 3 object without an enabled Arcade Physics body.
