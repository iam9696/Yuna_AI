# Technology: PHP

Constraints for PHP source files:
- Every PHP file declares `declare(strict_types=1);` as its first statement.
- Parameters, return values and class properties carry type declarations.
- Comparisons use `===` and `!==`; `==` and `!=` are not used.
- Classes are loaded through Composer's PSR-4 autoloader: the namespace maps to the directory and the class name to the file name, and no class file is included with `require` or `include`.
- Code follows the PER Coding Style of PHP-FIG.
- Code calls no function removed in PHP 8, such as `each`, `create_function` or `money_format`.
