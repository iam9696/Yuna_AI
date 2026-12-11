# Technology: Ruby review

Ruby code is defective when:
- a file lacks the magic comment `# frozen_string_literal: true`;
- a method, variable or file name is not `snake_case`, a class or module is not `CamelCase`, or a constant is not `SCREAMING_SNAKE_CASE`;
- it writes `rescue Exception`;
- it opens a file with `File.open` without a block and closes the handle by hand, or leaves it open;
- a value from input reaches `Kernel#open` or `URI.open`;
- it calls a method by a computed name with `send` instead of `public_send`.
