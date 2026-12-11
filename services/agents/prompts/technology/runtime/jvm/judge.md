# Technology: JVM review

Code for the JVM is defective when:
- it compiles for a Java release newer than the JVM that runs it, or without `--release`;
- it converts between bytes and text without an explicit charset;
- it installs or relies on the Security Manager;
- a class overrides `finalize()`, or a resource is left for garbage collection to release;
- it uses a JDK internal API (`sun.*`, `jdk.internal.*`), or opens a module with `--add-opens` to reach one.
