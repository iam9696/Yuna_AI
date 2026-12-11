# Technology: Godot

Constraints for work using Godot:
- Use _ready or @onready for Godot 4 child references that depend on scene tree initialization.
- Place Godot physics-body movement in the fixed physics callback _physics_process.
- Keep Godot 4 CharacterBody velocity in units per second when calling move_and_slide; do not pre-scale it by delta.
- Remove Godot nodes through queue_free during scene-tree callback processing.
