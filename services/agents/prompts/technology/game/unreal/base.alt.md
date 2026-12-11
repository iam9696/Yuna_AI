# Technology: Unreal Engine

Constraints for work using Unreal Engine:
- Use NewObject instead of C++ new for dynamic Unreal UObject instances outside Actor spawning and default-subobject construction.
- Use the world's SpawnActor API to create Unreal Actors instead of NewObject or C++ new.
- Expose persistent strong UObject member references to Unreal garbage collection with UPROPERTY or another supported strong-reference mechanism.
- Place Unreal Actor setup that needs a running world in BeginPlay, outside the Actor constructor.
- List each Unreal module required by the consuming module in its Build.cs.
- Use public Unreal module dependencies for public-header exposure and private dependencies for private-only use.
