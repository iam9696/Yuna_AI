# Technology: Mongoose review

Code that uses Mongoose is defective when:
- a model, query or document method receives a callback instead of being awaited;
- a filter carries request data without `sanitizeFilter`, globally or on the query;
- a `.lean()` result is saved or has a virtual, getter or document method called on it;
- a module that may be evaluated again calls `mongoose.model` with a schema without reusing `mongoose.models[name]`;
- an update query runs without `runValidators: true` and no global setting turns it on;
- `unique: true` is treated as a validation, or a duplicate-key error `11000` on its writes goes unhandled.
