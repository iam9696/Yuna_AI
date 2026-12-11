# Technology: Godot review

The work is defective when:
- A Godot 4 child reference requiring tree initialization is read before _ready or @onready evaluation.
- Physics-body movement is performed in Godot's variable-rate _process callback.
- Godot 4 CharacterBody velocity is multiplied by delta before move_and_slide consumes it.
- A node is freed immediately during Godot scene-tree callback processing.
