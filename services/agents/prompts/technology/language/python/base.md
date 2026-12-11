# Technology: Python

Constraints for Python source files:
- Modules, functions, methods and variables are `snake_case`, classes are `CapWords`, and module-level constants are `UPPER_CASE`.
- Public functions and methods annotate every parameter and their return type.
- No default argument value is a mutable object such as a list, dict or set; the default is `None` and the function creates the object.
- An `except` clause names the exceptions it handles; no bare `except:` is written.
- Files, locks, connections and other resources that must be released are opened in a `with` statement.
- Comparisons with `None` use `is` or `is not`, never `==` or `!=`.
