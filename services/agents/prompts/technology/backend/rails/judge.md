# Technology: Rails review

An application written against Ruby on Rails 8 is defective when:
- a controller passes input to a model without `params.expect` or `params.require(...).permit(...)`;
- it changes the schema outside a migration, or commits migrations without the `db/schema.rb` or `db/structure.sql` they produce;
- a controller that uses the session cookie skips forgery protection, a form is built without `form_with` or `button_to`, or the layout lacks `csrf_meta_tags`;
- it reads an application secret from somewhere other than `Rails.application.credentials`, or writes a credential value outside the encrypted credentials file;
- work deferred from a request runs outside an Active Job class enqueued with `perform_later`.
