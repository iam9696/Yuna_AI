# Technology: DynamoDB review

Code that uses Amazon DynamoDB is defective when:
- a request path reads with `Scan`, or reads by key against a table or index whose key does not match the access;
- a `Query` or `Scan` whose full result is needed stops at the first page while `LastEvaluatedKey` is present;
- an expression writes a value into its text, or names an attribute without a `#name` placeholder where a placeholder is needed;
- a write that must not overwrite an item, or must apply only to the version read, has no `ConditionExpression`;
- the `UnprocessedItems` or `UnprocessedKeys` of a batch response are dropped instead of resent with backoff;
- a read that must see the latest write goes to a global secondary index, or omits `ConsistentRead: true`.
