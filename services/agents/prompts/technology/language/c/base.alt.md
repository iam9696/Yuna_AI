# Technology: C

Constraints for code written in C:
- Every write into a buffer is bounded by the size of that buffer: never `gets`, `strcpy`, `strcat` or `sprintf`; use `snprintf`, or a copy whose length is checked against the destination.
- A `printf` or `scanf` family call takes a string literal as its format; outside data is passed as an argument and never becomes the format.
- A standard library call that can fail (`malloc`, `calloc`, `realloc`, `fopen`, `fread`, `fwrite` and similar) has its result checked before anything depends on it.
- No allocation is freed twice, and a pointer is never read, written or freed once its memory has been freed.
- Whatever a function allocates is freed on each way out of it, error returns too, or passed to a caller that takes over freeing it.
- Compiling with `-Wall -Wextra` raises no warning, and `-Werror` makes any warning fail the build.
