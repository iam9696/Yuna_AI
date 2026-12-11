# Capability: Codebase Forensics review

An account of an existing codebase is defective when:
- it describes what the code should do instead of what it does, or presents a suspected defect as the intended behavior;
- it names a hotspot on complexity alone or on change frequency alone;
- it treats files that the history shows changing together as independent on the strength of no import linking them;
- it states that a file, path or symbol exists when the codebase read does not contain it, on the strength of a declared layer or a conventional location;
- it declares code unused without a search of the whole codebase that finds no reference to it.
