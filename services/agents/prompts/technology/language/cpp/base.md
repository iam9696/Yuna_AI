# Technology: C++

Constraints for C++ source files:
- Owned heap objects are held by `std::unique_ptr` or `std::shared_ptr`, created with `std::make_unique` or `std::make_shared`; no explicit `new` or `delete` appears outside a class that manages that resource.
- A class that defines or deletes any of the destructor, copy constructor, copy assignment, move constructor or move assignment defines or deletes all five; a class that needs none of them declares none.
- Sequences live in `std::vector`, `std::array` or `std::string` and are passed as a container reference or a `std::span` (C++20); no C array is passed as a bare pointer, and no pointer arithmetic walks one.
- No pointer, reference, iterator or `std::string_view` is used after the object it refers to is destroyed, or after an operation on its container invalidates it.
- Conversions use `static_cast`, `const_cast`, `reinterpret_cast` or `dynamic_cast`; no C-style or functional cast is written.
- A function that overrides a virtual function is marked `override` or `final` and does not repeat `virtual`.
