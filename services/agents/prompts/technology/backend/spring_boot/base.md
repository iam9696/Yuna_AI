# Technology: Spring Boot

Constraints for services written against Spring Boot 3 and later:
- Servlet, validation and persistence APIs are imported from the `jakarta.*` packages; `javax.*` imports of those APIs are not used.
- Web security is configured by a `SecurityFilterChain` bean built from `HttpSecurity`; `WebSecurityConfigurerAdapter` is not used.
- Request authorization is declared with `authorizeHttpRequests` and `requestMatchers`; `authorizeRequests`, `antMatchers` and `mvcMatchers` are not used.
- Beans receive their dependencies through constructor parameters into `final` fields; `@Autowired` on fields is not used.
- A `@RequestBody` that carries Bean Validation constraints is annotated with `@Valid` or `@Validated`, with `spring-boot-starter-validation` among the dependencies the DATOS DE LA CORRIDA block declares.
- `@Transactional` goes on public methods called from another bean; a call from within the same class does not start a transaction.
