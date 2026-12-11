# Technology: C++ review

A C++ source file is defective when:
- it writes `new` or `delete` outside a class that manages that resource, or holds an owned heap object in a raw pointer;
- a class defines or deletes some of the destructor, copy and move operations but not all five;
- it passes a C array as a bare pointer or walks one with pointer arithmetic where `std::vector`, `std::array`, `std::string` or `std::span` fits;
- it uses a pointer, reference, iterator or `std::string_view` after its object is destroyed or after its container invalidated it;
- it contains a C-style or functional cast;
- an overriding function lacks `override` or `final`, or repeats `virtual`.
