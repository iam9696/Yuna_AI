# Technology: Flask review

An application written against Flask 3 is defective when:
- the app is created at module level instead of by a `create_app()` factory, or its routes are not grouped in Blueprints the factory registers;
- the production configuration or start command enables debug mode or the interactive debugger;
- production serves the app with `flask run` or `app.run()`;
- code outside a request uses `current_app`, `g` or an app-bound extension without `with app.app_context()`;
- it uses `before_first_request`, `flask.json.JSONEncoder`, `JSONDecoder`, `app.json_encoder` or `app.json_decoder`.
