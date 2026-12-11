# Technology: Spring Boot review

A service written against Spring Boot 3 or later is defective when:
- it imports a servlet, validation or persistence API from `javax.*`;
- it configures web security by extending `WebSecurityConfigurerAdapter` instead of a `SecurityFilterChain` bean;
- it declares request authorization with `authorizeRequests`, `antMatchers` or `mvcMatchers`;
- a bean receives a dependency through a field annotated `@Autowired`;
- a `@RequestBody` with Bean Validation constraints lacks `@Valid` or `@Validated`, or `spring-boot-starter-validation` is not among the declared dependencies;
- it relies on `@Transactional` on a private method or on a method called from within its own class.
