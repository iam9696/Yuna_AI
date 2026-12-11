# Technology: DynamoDB

Constraints for code that reads and writes Amazon DynamoDB:
- Items are read by key with `GetItem` or `Query`, against the table or an index whose key matches the access; `Scan` is not used on a request path.
- A `Query` or `Scan` result that carries `LastEvaluatedKey` is incomplete; the next call passes it as `ExclusiveStartKey` until no `LastEvaluatedKey` comes back.
- Expressions name attributes through `ExpressionAttributeNames` placeholders (`#name`) and values through `ExpressionAttributeValues` placeholders (`:value`); no value is written into the expression text.
- A write that must not overwrite an existing item, or must apply only to the version read, carries a `ConditionExpression`: `attribute_not_exists` on the key, or a comparison on a version attribute.
- After `BatchWriteItem` or `BatchGetItem`, the `UnprocessedItems` or `UnprocessedKeys` of the response are sent again with exponential backoff until none remain.
- A read that must see the latest write goes to the table or a local secondary index with `ConsistentRead: true`; a global secondary index is read as eventually consistent.
