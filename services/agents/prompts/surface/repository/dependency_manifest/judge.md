# Surface: Dependency Manifest review

A dependency manifest is defective when:
- a package needed only to build, test or check is declared among those the application needs when it runs, or the other way round;
- the lockfile is missing from the repository, or the work writes or edits it by hand;
- the repository carries the lockfiles of more than one package manager;
- it declares a package or a version that the DATOS DE LA CORRIDA block does not list.
