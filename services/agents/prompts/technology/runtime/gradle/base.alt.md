# Technology: Gradle

Constraints for projects that Gradle builds:
- Every build goes through the Gradle Wrapper kept in the repository (`gradlew`, `gradlew.bat` and `gradle/wrapper/`); a Gradle installed on the machine is never invoked.
- `implementation`, `api`, `compileOnly`, `runtimeOnly` and their test variants declare the dependencies; the configurations removed in Gradle 7, `compile`, `runtime`, `testCompile` and `testRuntime`, do not appear.
- A Java toolchain in the build states the Java version; the JDK that launches Gradle does not decide it.
- A task is created with `tasks.register` and its configuration stays lazy; no task is made with `tasks.create`.
- Each dependency has a fixed version: no `+` suffix, no `latest.release`, no range and no changing module.
