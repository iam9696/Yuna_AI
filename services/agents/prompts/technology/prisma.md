# Technology: Prisma

Stack constraints for artifacts targeting Prisma ORM:
- Schema in `prisma/schema.prisma`; models are singular, PascalCase.
- Migrations are additive by default; destructive changes require explicit `// BREAKING` marker.
- Client generation via `prisma generate`; schema sync via `prisma db push`; never edit the generated client manually.
- Relations are explicit; no implicit join tables.
