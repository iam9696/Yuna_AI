# Technology: CPython

Constraints for programs that the CPython interpreter runs:
- A virtual environment made with `python -m venv` hosts the program; the system interpreter receives no installed package.
- Whatever a runnable module does at top level sits inside `if __name__ == "__main__":`, and an import of that module triggers no work.
- The encoding is always given explicitly: to `open` in text mode and to any other text API that accepts one.
- A timestamp always carries its time zone: use `datetime.now(timezone.utc)`; `datetime.utcnow()` and `datetime.utcfromtimestamp()` are deprecated since Python 3.12.
- A command goes to `subprocess` as an argument list, and `shell=True` never meets a value outside the program's control.
