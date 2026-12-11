# Technology: FastAPI review

A service written against FastAPI is defective when:
- a model or a call on it uses the Pydantic v1 API: `.dict()`, `.json()`, `parse_obj` or `class Config`;
- a path operation declares no response model, or returns fields outside it;
- a path operation opens its own database session, reads the current user or builds a shared resource instead of receiving it through `Depends`, or a dependency holding a resource does not release it after `yield`;
- an `async def` path operation or dependency makes a blocking call;
- startup or shutdown logic uses `@app.on_event` instead of `lifespan`.
