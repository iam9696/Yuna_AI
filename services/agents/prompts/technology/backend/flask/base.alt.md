# Technology: Flask

Constraints for applications that target Flask 3:
- A `create_app()` factory creates the app and registers the Blueprints that hold its routes.
- In production, neither debug mode nor the interactive debugger is enabled.
- The production app is served by a WSGI server, Gunicorn, Waitress or similar; `flask run` and `app.run()` are not used there.
- Outside a request, anything that touches `current_app`, `g` or an app-bound extension runs within `with app.app_context()`.
- The code avoids every API Flask 2.3 removed: `before_first_request`, `flask.json.JSONEncoder` and `JSONDecoder`, `app.json_encoder` and `app.json_decoder`.
