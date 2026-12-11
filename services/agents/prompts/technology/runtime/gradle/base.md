# Technology: Gradle

Constraints for projects built with Gradle:
- The build runs through the committed Gradle Wrapper (`gradlew`, `gradlew.bat` and `gradle/wrapper/`), never through a Gradle installed on the machine.
- Dependencies are declared with `implementation`, `api`, `compileOnly`, `runtimeOnly` and their test variants; `compile`, `runtime`, `testCompile` and `testRuntime`, removed in Gradle 7, are not used.
- The Java version is declared with a Java toolchain in the build, not taken from the JDK that runs Gradle.
- Tasks are registered with `tasks.register` and configured lazily; `tasks.create` is not used.
- Dependency versions are fixed: no dynamic version (a `+` suffix, `latest.release` or a range) and no changing module.
