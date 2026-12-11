# Technology: Python review

Python code is defective when:
- a module, function, method or variable is not `snake_case`, a class is not `CapWords`, or a module-level constant is not `UPPER_CASE`;
- a public function or method leaves a parameter or its return without a type annotation;
- a parameter defaults to a mutable object such as a list, dict or set;
- it writes a bare `except:`;
- it opens a file, lock, connection or other resource that must be released outside a `with` statement;
- it compares with `None` using `==` or `!=`.
