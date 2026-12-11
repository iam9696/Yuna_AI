# Technology: Maven

Constraints for projects built with Maven:
- The build runs through the committed Maven Wrapper (`mvnw`, `mvnw.cmd` and `.mvn/wrapper/`), never through a Maven installed on the machine.
- Every plugin in the POM declares its version.
- Dependencies used only by tests have scope `test`, and those the runtime environment supplies have scope `provided`.
- The Java version is set with the `release` option of `maven-compiler-plugin` (`maven.compiler.release`), not with `source` and `target`.
- Dependencies use fixed release versions: no `SNAPSHOT` and no version range.
