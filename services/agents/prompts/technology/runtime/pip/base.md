# Technology: pip

Constraints for Python packages installed with pip:
- pip runs as `python -m pip`, bound to the interpreter of the environment it installs into.
- pip installs only into the active virtual environment; `--break-system-packages`, `--user` and `sudo` are not used.
- A requirements file pins every package to an exact version with `==`.
- The installed set passes `pip check`: no installed package has a missing or incompatible dependency.
