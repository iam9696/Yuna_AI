# Technology: CPython review

A program for CPython is defective when:
- it installs packages into the system interpreter instead of a virtual environment;
- a runnable module does work at top level outside `if __name__ == "__main__":`, so importing it starts something;
- a text-mode `open`, or another text API that takes an encoding, relies on the default encoding;
- a timestamp is created with `datetime.utcnow()` or `datetime.utcfromtimestamp()`, or without a time zone;
- a `subprocess` call uses `shell=True` with a value the program does not control.
