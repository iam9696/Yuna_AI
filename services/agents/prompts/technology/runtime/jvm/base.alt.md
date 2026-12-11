# Technology: JVM

Constraints for code that the Java Virtual Machine runs:
- The `--release` of `javac` names a Java version that is never newer than the JVM the code runs on.
- Every read and write of text states its charset; UTF-8 is the default charset only from JDK 18 on.
- The Security Manager is neither installed nor relied on: from JDK 24 it is disabled for good.
- A resource is freed on purpose, through try-with-resources or `java.lang.ref.Cleaner`, and the garbage collector is never what frees it; `finalize()`, deprecated for removal since JDK 18, is overridden by no class.
- No JDK internal API (`sun.*`, `jdk.internal.*`) is used, and no `--add-opens` opens a module to reach one: since JDK 17 they are strongly encapsulated.
