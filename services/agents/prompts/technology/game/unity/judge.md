# Technology: Unity review

The work is defective when:
- A MonoBehaviour is constructed directly with new instead of being created as a Unity component.
- Recurring Rigidbody forces are applied from a variable-rate Unity callback.
- A background thread accesses UnityEngine scene objects.
- Code relies on ?. or ?? to detect a destroyed UnityEngine.Object.
