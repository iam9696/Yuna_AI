# Technology: C++

Constraints for code written in C++:
- An owned heap object sits in a `std::unique_ptr` or `std::shared_ptr` made with `std::make_unique` or `std::make_shared`; `new` and `delete` are written only inside a class whose job is to manage that resource.
- Defining or deleting one of the destructor, copy constructor, copy assignment, move constructor or move assignment means defining or deleting all five; a class that needs none of them declares none.
- A sequence is a `std::vector`, `std::array` or `std::string`, handed over by container reference or as a `std::span` (C++20); a C array never travels as a bare pointer, and pointer arithmetic never walks one.
- A pointer, reference, iterator or `std::string_view` is never used once its object is destroyed, or once an operation on its container has invalidated it.
- Every explicit conversion is a `static_cast`, `const_cast`, `reinterpret_cast` or `dynamic_cast`; C-style and functional casts are not written.
- An overriding member function carries `override` or `final`, without a repeated `virtual`.
