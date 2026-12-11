# Technology: PHP review

PHP code is defective when:
- a file does not open with `declare(strict_types=1);`;
- a parameter, return value or class property has no type declaration;
- it compares with `==` or `!=`;
- a class lives outside the PSR-4 mapping of its namespace, or a class file is loaded with `require` or `include`;
- it departs from the PER Coding Style;
- it calls a function removed in PHP 8, such as `each`, `create_function` or `money_format`.
