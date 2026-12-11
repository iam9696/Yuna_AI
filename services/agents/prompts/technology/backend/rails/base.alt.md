# Technology: Rails

Constraints for applications that target Ruby on Rails 8:
- Models receive controller input only through strong parameters, `params.expect` or `params.require(...).permit(...)`, naming each attribute allowed.
- Every schema change is an Active Record migration committed together with the `db/schema.rb` or `db/structure.sql` it produces when run.
- Controllers that rely on the session cookie keep forgery protection: forms come from `form_with` or `button_to`, the layout has `csrf_meta_tags`, and those controllers never call `skip_forgery_protection`.
- The code takes application secrets from `Rails.application.credentials`; their values sit in the encrypted credentials file, changed through `bin/rails credentials:edit`.
- Anything moved out of the request runs as an Active Job class queued with `perform_later`.
