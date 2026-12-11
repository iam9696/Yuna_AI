# Technology: Maven review

A Maven build is defective when:
- the Maven Wrapper is not committed, or a script or CI step invokes an installed `mvn` instead of `mvnw`;
- a plugin in the POM has no version;
- a dependency used only by tests is not in scope `test`, or one the runtime environment supplies is not in scope `provided`;
- the Java version is set with `source` and `target` instead of `release`;
- a dependency uses a `SNAPSHOT` or a version range.
