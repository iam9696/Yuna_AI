# Technology: CPython

Constraints for programs run on the CPython interpreter:
- The program runs in a virtual environment created with `python -m venv`; nothing is installed into the system interpreter.
- A module meant to be run puts its top-level work under `if __name__ == "__main__":`; importing it starts nothing.
- Every text-mode `open`, and every other text API that takes an encoding, passes the encoding explicitly.
- Timestamps are timezone-aware: `datetime.now(timezone.utc)`, not `datetime.utcnow()` or `datetime.utcfromtimestamp()`, deprecated since Python 3.12.
- `subprocess` receives the command as a list of arguments; `shell=True` is never used with a value the program does not control.
