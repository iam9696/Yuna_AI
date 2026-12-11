# Technology: pip review

A pip setup is defective when:
- a command runs `pip` or `pip3` directly instead of `python -m pip`;
- an install targets something other than the active virtual environment, or uses `--break-system-packages`, `--user` or `sudo`;
- a line of a requirements file has no exact `==` version;
- `pip check` reports a missing or incompatible dependency.
