# Technology: Mongoose

Constraints for code that models and queries MongoDB with Mongoose:
- Model, query and document methods are awaited as promises; no callback is passed to them.
- Filters built from request data go through `sanitizeFilter`, set globally with `mongoose.set('sanitizeFilter', true)` or as an option of the query.
- A result obtained with `.lean()` is a plain object: no `save`, virtual, getter or other document method is used on it.
- Each model is compiled once per connection; module code that may be evaluated again reuses `mongoose.models[name]` instead of calling `mongoose.model` with the schema a second time.
- `updateOne`, `updateMany`, `findOneAndUpdate` and `findByIdAndUpdate` run with `runValidators: true`, on the query or globally.
- `unique: true` builds a unique index and is not a validator; a duplicate arrives as a MongoDB error with code `11000`, and the code handles it.
