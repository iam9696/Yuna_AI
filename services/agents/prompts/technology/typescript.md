# Technology: TypeScript

Stack constraints for artifacts targeting TypeScript:
- Strict mode: no implicit `any`; `unknown` plus narrowing for unknown inputs.
- Types explicit at boundaries (function signatures, exports); inference internally.
- Import paths use the aliases the DATOS DE LA CORRIDA block declares for this work — an alias the block does not declare does not resolve; with none declared, imports are relative.
- JSX compiles under the jsx mode the DATOS DE LA CORRIDA block declares.
- `import type` for type-only imports; `interface` for object shapes, `type` for unions and intersections.
