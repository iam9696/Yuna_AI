# Technology: MongoDB

Constraints for code that works with MongoDB through its driver:
- Filtering on an `ObjectId` `_id` turns the incoming string into `new ObjectId(value)` first; the plain string is never compared against an `ObjectId`.
- Request data enters a filter only after it is confirmed to be a scalar of the expected type; no object coming from input is used as a filter or as an operator.
- Each operation in a transaction is passed the transaction's session (`{ session }`), and the transaction is run with `session.withTransaction`.
- The process holds a single `MongoClient`, shared by all requests; requests neither open nor close clients of their own.
- `updateOne` and `updateMany` take update operators (`$set`, `$inc`, `$push`...) or a pipeline; replacing a whole document is done with `replaceOne`.
- Arrays in a document stay bounded; whatever keeps piling up goes into a collection of its own, each document pointing to its parent.
