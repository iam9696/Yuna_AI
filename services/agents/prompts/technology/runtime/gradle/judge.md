# Technology: Gradle review

A Gradle build is defective when:
- the Gradle Wrapper is not committed, or a script or CI step invokes an installed `gradle` instead of `gradlew`;
- a dependency is declared with `compile`, `runtime`, `testCompile` or `testRuntime`;
- the Java version is not declared with a Java toolchain;
- a task is created with `tasks.create`, or configured eagerly;
- a dependency uses a dynamic version (`+`, `latest.release` or a range) or is a changing module.
