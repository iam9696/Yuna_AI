# Technology: Maven

Constraints for projects that Maven builds:
- Every build goes through the Maven Wrapper kept in the repository (`mvnw`, `mvnw.cmd` and `.mvn/wrapper/`); a Maven installed on the machine is never invoked.
- No plugin in the POM is left without a version.
- A dependency needed only by tests is in scope `test`; one that the runtime environment provides is in scope `provided`.
- `maven-compiler-plugin` gets the Java version through its `release` option (`maven.compiler.release`); `source` and `target` do not set it.
- Each dependency points to a fixed release: never a `SNAPSHOT`, never a version range.
