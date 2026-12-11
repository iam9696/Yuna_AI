# Technology: Python

Constraints for code written in Python:
- `snake_case` names modules, functions, methods and variables; `CapWords` names classes; `UPPER_CASE` names module-level constants.
- Each public function and method has an annotation on every parameter and on its return.
- A parameter never defaults to a mutable object like a list, dict or set: it defaults to `None`, and the function builds the object itself.
- Every `except` clause lists the exceptions it catches; a bare `except:` never appears.
- A file, lock, connection or any resource that needs releasing is acquired inside a `with` statement.
- `None` is compared with `is` or `is not`, not with `==` or `!=`.
