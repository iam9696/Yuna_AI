# Technology: TypeDoc review

Work using TypeDoc is defective when:
- a TypeDoc @param tag names neither a signature parameter nor a supported nested parameter path.
- a TypeDoc @typeParam tag names a type parameter absent from the documented symbol.
- a declaration reference in a TypeDoc @link tag targets a symbol absent from the generated documentation.
- a TypeDoc @inheritDoc target cannot resolve to a documented declaration.
