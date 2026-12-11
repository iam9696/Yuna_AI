# Technology: Postmark review

Code that sends mail through Postmark is defective when:
- a send authenticates with the Account API token instead of a Server API token;
- a broadcast message goes out on the default `outbound` stream or another transactional stream;
- a stored template is rendered in code instead of sent through the template endpoint with `TemplateAlias` or `TemplateId` and `TemplateModel`;
- a batch call carries more than 500 messages, or the `ErrorCode` of each entry of its response is not read;
- a send rejected with `ErrorCode` 406 is retried to the same address or not recorded.
