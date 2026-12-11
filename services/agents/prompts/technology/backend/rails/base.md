# Technology: Rails

Constraints for applications written against Ruby on Rails 8:
- Controller input reaches a model only through strong parameters, `params.expect` or `params.require(...).permit(...)`, listing the permitted attributes.
- Schema changes are Active Record migrations, and the `db/schema.rb` or `db/structure.sql` that running them produces is committed with them.
- Forgery protection stays on for controllers that use the session cookie: forms are built with `form_with` or `button_to`, the layout includes `csrf_meta_tags`, and `skip_forgery_protection` is not used on them.
- Application secrets are read from `Rails.application.credentials`, whose values live in the encrypted credentials file edited with `bin/rails credentials:edit`.
- Work deferred from a request is an Active Job class enqueued with `perform_later`.
