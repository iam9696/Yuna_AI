# Technology: pytest review

A test run with pytest is defective when:
- its file is named neither `test_*.py` nor `*_test.py`, its function does not start with `test`, or its class does not start with `Test` or defines `__init__`;
- it checks with `self.assert*` calls or with `try`/`except` instead of plain `assert` and `pytest.raises`;
- setup that needs a teardown lives outside a fixture, a fixture cleans up anywhere but after its `yield`, or the test shares mutable state at module level with other tests;
- it writes a file outside `tmp_path`, or changes an environment variable or an attribute without `monkeypatch`;
- it imports a shared fixture or `conftest.py` instead of requesting the fixture by parameter name;
- it uses a custom mark that `markers` in the pytest configuration does not register.
