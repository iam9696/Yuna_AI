# Technology: Mongoose

Constraints for code that defines and queries MongoDB models with Mongoose:
- Await model, query and document methods as promises; never hand them a callback.
- Request data in a filter passes through `sanitizeFilter`, either globally with `mongoose.set('sanitizeFilter', true)` or as an option on that query.
- What `.lean()` returns is a plain object, so `save`, virtuals, getters and the other document methods are never called on it.
- A model is compiled a single time per connection; module code that can run again takes `mongoose.models[name]` rather than calling `mongoose.model` with the schema once more.
- `updateOne`, `updateMany`, `findOneAndUpdate` and `findByIdAndUpdate` carry `runValidators: true`, per query or as a global setting.
- `unique: true` creates a unique index, not a validation; a duplicate shows up as a MongoDB error with code `11000`, which the code handles.
