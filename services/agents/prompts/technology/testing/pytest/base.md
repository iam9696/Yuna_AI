# Technology: pytest

Constraints for tests run with pytest:
- Test files are named `test_*.py` or `*_test.py`; test functions start with `test`; test classes start with `Test` and have no `__init__` method.
- Checks are plain `assert` statements, and an expected exception is checked with `pytest.raises` used as a context manager.
- Setup that needs a teardown lives in a fixture that yields its value and runs the teardown after the `yield`; tests share no mutable state at module level.
- Tests write files only under `tmp_path` and change environment variables and attributes only through `monkeypatch`.
- Fixtures shared across files live in `conftest.py` and are requested by parameter name; no test module imports them or imports `conftest.py`.
- Every custom mark is registered under `markers` in the pytest configuration.
