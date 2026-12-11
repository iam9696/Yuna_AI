# Surface: Export review

An export is defective when:
- a field of a delimited text export that contains the delimiter, a double quote or a line break is not enclosed in double quotes, or a double quote inside it is not doubled;
- it does not declare its character encoding;
- a cell whose value begins with `=`, `+`, `-`, `@`, a tab or a carriage return is written without a leading single quote;
- a date or time is not in ISO 8601, or a time lacks its offset from UTC;
- a large export holds the whole result in memory at once inside the request;
- it contains a record or field the requester may not read, or ignores the filters of the view it comes from.
