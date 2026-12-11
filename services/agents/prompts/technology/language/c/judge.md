# Technology: C review

A C source file is defective when:
- it calls `gets`, `strcpy`, `strcat` or `sprintf`, or writes into a buffer with no bound taken from the buffer's size;
- a `printf` or `scanf` family call takes a format that is not a string literal;
- it relies on the result of `malloc`, `calloc`, `realloc`, `fopen`, `fread`, `fwrite` or another call that can fail without checking it;
- it frees an allocation twice, or reads, writes or frees a pointer after its memory was freed;
- a path out of a function, an error path included, leaves memory it allocated neither freed nor handed to a caller that frees it;
- it raises a warning under `-Wall -Wextra`, or the build does not compile with `-Werror`.
