# Technology: MongoDB review

Code that reads and writes MongoDB is defective when:
- a filter compares a string against an `ObjectId` field without converting it with `new ObjectId(value)`;
- request data reaches a filter without being checked as a scalar of the expected type, so an object from input can act as a filter or an operator;
- an operation inside a transaction is called without the transaction's session, or the transaction is not run through `session.withTransaction`;
- a `MongoClient` is created or closed per request instead of once per process;
- `updateOne` or `updateMany` receives a document without update operators, or a replacement is done without `replaceOne`;
- an array inside a document grows with no bound.
