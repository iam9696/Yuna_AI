# Technology: Unity

Constraints for work using Unity:
- Obtain new Unity MonoBehaviour components through AddComponent or GameObject instantiation rather than new.
- Use Unity's FixedUpdate callback for recurring Rigidbody force application.
- Keep calls that access UnityEngine scene objects on the Unity main thread.
- Check destroyed UnityEngine.Object references with Unity's object equality semantics instead of C# ?. or ?? null tests.
