# Technology: FastAPI

Constraints for services written against FastAPI:
- Request and response models are Pydantic v2 models: `model_dump`, `model_validate` and `model_config` are used; `.dict()`, `.json()`, `parse_obj` and `class Config` are not.
- Each path operation declares its response model, through the return type or `response_model`, and returns only the fields of that model.
- Database sessions, the current user and shared resources reach path operations through `Depends`; a dependency that must release a resource uses `yield`.
- An `async def` path operation awaits only non-blocking calls; a path operation that calls blocking I/O is declared with `def`.
- Startup and shutdown logic lives in the `lifespan` async context manager passed to `FastAPI()`; `@app.on_event` is not used.
