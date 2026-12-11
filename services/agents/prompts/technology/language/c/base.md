# Technology: C

Constraints for C source files:
- No call writes into a buffer without a bound set by the buffer's size: `gets`, `strcpy`, `strcat` and `sprintf` are not used; `snprintf`, or a copy checked against the destination size, takes their place.
- The format argument of a `printf` or `scanf` family call is a string literal; data from outside the program goes in as an argument, never as the format.
- The result of every standard library call that can fail (`malloc`, `calloc`, `realloc`, `fopen`, `fread`, `fwrite` and the like) is checked before the program relies on it.
- Each allocation is freed at most once, and no pointer is read, written or freed again after the memory it points to is freed.
- Memory a function allocates is freed on every path out of it, error paths included, or handed to a caller that owns freeing it.
- The code compiles with `-Wall -Wextra` and no warning, and the build turns warnings into errors with `-Werror`.
