# Technology: Spring Boot

Constraints for services that target Spring Boot 3 and later:
- Imports of the servlet, validation and persistence APIs come from `jakarta.*`, never from their `javax.*` packages.
- A `SecurityFilterChain` bean assembled from `HttpSecurity` configures web security; nothing extends `WebSecurityConfigurerAdapter`.
- `authorizeHttpRequests` with `requestMatchers` declares which requests are authorized; there is no `authorizeRequests`, `antMatchers` or `mvcMatchers`.
- Each bean takes its dependencies as constructor parameters stored in `final` fields, with no field annotated `@Autowired`.
- Every `@RequestBody` with Bean Validation constraints is marked `@Valid` or `@Validated`, and `spring-boot-starter-validation` is one of the dependencies the DATOS DE LA CORRIDA block declares.
- `@Transactional` is placed on public methods that another bean calls; calling such a method from its own class opens no transaction.
