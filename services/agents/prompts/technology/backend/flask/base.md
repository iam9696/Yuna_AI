# Technology: Flask

Constraints for applications written against Flask 3:
- The app is built by a `create_app()` factory, and its routes are grouped in Blueprints that the factory registers.
- Debug mode and the interactive debugger are off in production.
- Production serves the app through a WSGI server such as Gunicorn or Waitress, never through `flask run` or `app.run()`.
- Code that uses `current_app`, `g` or app-bound extensions outside a request runs inside `with app.app_context()`.
- No API removed in Flask 2.3 is used: `before_first_request`, `flask.json.JSONEncoder` and `JSONDecoder`, `app.json_encoder` and `app.json_decoder`.
