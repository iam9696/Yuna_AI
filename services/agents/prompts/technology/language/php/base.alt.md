# Technology: PHP

Constraints for code written in PHP:
- The first statement of each PHP file is `declare(strict_types=1);`.
- Each parameter, return value and class property has a declared type.
- Equality is checked with `===` and `!==`, never with `==` or `!=`.
- Composer's PSR-4 autoloader loads every class, with the namespace matching the directory and the class name matching the file name; class files are never pulled in by `require` or `include`.
- The layout of the code is the PER Coding Style of PHP-FIG.
- No call goes to a function PHP 8 removed, such as `each`, `create_function` or `money_format`.
