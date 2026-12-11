# Technology: JVM

Constraints for code that runs on the Java Virtual Machine:
- Sources compile with `javac --release` set to a Java version no newer than the JVM that runs them.
- Text is read and written with an explicit charset; the default charset is UTF-8 only from JDK 18.
- No code installs or relies on the Security Manager: it is permanently disabled from JDK 24.
- Resources are released explicitly, with try-with-resources or `java.lang.ref.Cleaner`, never left to garbage collection; no class overrides `finalize()`, deprecated for removal since JDK 18.
- Code uses no JDK internal API (`sun.*`, `jdk.internal.*`) and opens no module with `--add-opens` to reach one: JDK 17 encapsulates them strongly.
