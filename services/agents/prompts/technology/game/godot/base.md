# Technology: Godot

Constraints for work using Godot:
- In Godot 4, access scene children that require tree initialization from _ready or an @onready initializer.
- Run Godot physics-body movement in _physics_process rather than the variable-rate _process callback.
- In Godot 4, pass velocity in units per second to CharacterBody2D or CharacterBody3D move_and_slide without multiplying that velocity by delta.
- Use queue_free for Godot nodes removed while scene-tree callbacks are being processed.
