# Technology: Unreal Engine review

The work is defective when:
- A dynamic UObject outside Actor spawning and default-subobject construction is allocated with plain C++ new.
- An Actor is created with NewObject or plain C++ new.
- A persistent strong UObject member reference has neither UPROPERTY tracking nor another supported strong-reference mechanism.
- An Actor constructor performs initialization requiring the running Unreal world.
- A required Unreal module dependency is missing from the consuming module's Build.cs.
- An Unreal module dependency's public or private visibility does not match its use.
