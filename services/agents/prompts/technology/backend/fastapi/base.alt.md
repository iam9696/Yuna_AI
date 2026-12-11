# Technology: FastAPI

Constraints for services built with FastAPI:
- Models follow Pydantic v2: the code calls `model_dump` and `model_validate` and configures with `model_config`, never `.dict()`, `.json()`, `parse_obj` or `class Config`.
- Every path operation names its response model, as return type or `response_model`, and what it returns holds only that model's fields.
- Path operations get database sessions, the current user and shared resources from `Depends`, and a dependency that holds a resource releases it after `yield`.
- Inside `async def`, only non-blocking calls are awaited; a path operation that does blocking I/O is a plain `def`.
- The `lifespan` async context manager given to `FastAPI()` holds startup and shutdown; there is no `@app.on_event`.
