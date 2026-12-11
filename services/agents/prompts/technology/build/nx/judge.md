# Technology: Nx review

Work in an Nx workspace is defective when:
- a build, test or lint command calls the underlying tool inside a project folder instead of going through Nx;
- a target that needs its dependency projects' outputs has no `^` entry in `dependsOn`;
- a cached target writes a file outside its `outputs`, leaves out of its `inputs` something its result depends on, or keeps `cache` on with a non-deterministic result;
- a project imports a path inside another project instead of its entry point, or breaks a tag constraint of `@nx/enforce-module-boundaries`.
