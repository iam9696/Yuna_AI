# Technology: pip

Constraints for Python packages that pip installs:
- pip is always invoked as `python -m pip`, tied to the interpreter of the target environment.
- The active virtual environment is the only place pip installs into; neither `--break-system-packages`, `--user` nor `sudo` appears.
- Each package in a requirements file has its exact version fixed with `==`.
- `pip check` reports nothing on the installed set: every installed package has its dependencies present and compatible.
