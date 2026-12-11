# Technology: Ruby

Constraints for Ruby source files:
- Every Ruby file starts with the magic comment `# frozen_string_literal: true`.
- Methods, variables and file names are `snake_case`, classes and modules are `CamelCase`, and constants are `SCREAMING_SNAKE_CASE`.
- A `rescue` clause names the `StandardError` subclasses it handles; `rescue Exception` is not written.
- A file is opened with `File.open` and a block, or read and written whole with `File.read` and `File.write`; no file handle is left for the program to close by hand.
- `Kernel#open` and `URI.open` are never called with a value that comes from input; such a value reaches only `File` methods or an HTTP client.
- A method called by a computed name is called with `public_send`, not `send`.
