# Technology: pytest

Constraints for tests that pytest executes:
- A test file is called `test_*.py` or `*_test.py`; a test function begins with `test`; a test class begins with `Test` and defines no `__init__`.
- Every check is a bare `assert`, and an exception the test expects is caught with `pytest.raises` as a context manager.
- Setup that has to be undone goes in a fixture, which yields what it provides and undoes it after its `yield`; no mutable state is shared between tests at module level.
- Files that a test writes go under `tmp_path`, and environment variables and attributes change only through `monkeypatch`.
- A fixture used by several files sits in `conftest.py` and reaches a test through its parameter name; test modules never import it or `conftest.py`.
- Each custom mark appears under `markers` in the pytest configuration.
