# Technology: Unreal Engine

Constraints for work using Unreal Engine:
- Create dynamic Unreal UObject instances outside Actor spawning and default-subobject construction through NewObject rather than plain C++ new.
- Create Unreal Actor instances through the world's SpawnActor API rather than NewObject or plain C++ new.
- Keep persistent strong UObject member references visible to Unreal's garbage collector through UPROPERTY or another supported strong-reference mechanism.
- Use BeginPlay for Unreal Actor initialization that depends on the running world instead of doing it in the Actor constructor.
- Declare required Unreal module dependencies in the consuming module's Build.cs.
- Give Unreal module dependencies public visibility when exposed through public headers and private visibility when used only in private implementation.
