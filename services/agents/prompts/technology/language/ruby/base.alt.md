# Technology: Ruby

Constraints for code written in Ruby:
- The first line of each Ruby file is the magic comment `# frozen_string_literal: true`.
- `snake_case` names methods, variables and files; `CamelCase` names classes and modules; `SCREAMING_SNAKE_CASE` names constants.
- Each `rescue` lists the `StandardError` subclasses it catches, and `rescue Exception` never appears.
- Opening a file means `File.open` with a block, or `File.read` and `File.write` for the whole content; no open handle waits for a manual close.
- A value taken from input is never passed to `Kernel#open` or `URI.open`; it goes only to `File` methods or to an HTTP client.
- A call through a method name built at runtime goes through `public_send`, never `send`.
