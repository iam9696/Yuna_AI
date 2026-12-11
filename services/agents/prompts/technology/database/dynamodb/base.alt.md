# Technology: DynamoDB

Constraints for code that works with Amazon DynamoDB:
- Reads go by key, through `GetItem` or `Query` on the table or on an index keyed for that access; no request path runs a `Scan`.
- When a `Query` or `Scan` returns `LastEvaluatedKey`, more results remain: the following call sends it as `ExclusiveStartKey`, and this repeats until the key is absent.
- Attribute names in expressions use `ExpressionAttributeNames` placeholders (`#name`) and values use `ExpressionAttributeValues` placeholders (`:value`); the expression text holds no literal value.
- Writes that must not replace an existing item, or that apply only to the version that was read, include a `ConditionExpression`: `attribute_not_exists` on the key, or a check on a version attribute.
- The `UnprocessedItems` or `UnprocessedKeys` that `BatchWriteItem` or `BatchGetItem` return are resent with exponential backoff until the response has none.
- Reads that need the latest write target the table or a local secondary index with `ConsistentRead: true`; reads from a global secondary index are eventually consistent.
