# Technology: MongoDB

Constraints for code that reads and writes MongoDB through its driver:
- A filter on an `_id` of type `ObjectId` converts the received string with `new ObjectId(value)`; a string never stands in for an `ObjectId`.
- A value taken from a request is checked to be a scalar of the expected type before it goes into a filter; an object from input never becomes a filter or a query operator.
- Every operation inside a transaction receives the transaction's session in its options (`{ session }`), and the transaction runs through `session.withTransaction`.
- One `MongoClient` is created per process and reused by every request; no request creates or closes its own client.
- `updateOne` and `updateMany` receive update operators (`$set`, `$inc`, `$push`...) or a pipeline; a whole replacement document goes through `replaceOne`.
- No array inside a document grows without bound; items that keep accumulating are documents of their own collection that reference their parent.
