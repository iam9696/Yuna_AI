# Technology: Unity

Constraints for work using Unity:
- Create Unity MonoBehaviour instances with AddComponent or by instantiating a GameObject that carries them, never with a C# constructor.
- Apply repeated Unity Rigidbody forces in FixedUpdate.
- Access UnityEngine scene objects from Unity's main thread.
- Use UnityEngine.Object equality semantics to check whether a referenced Unity object has been destroyed, rather than relying on C# null-conditional or null-coalescing operators.
