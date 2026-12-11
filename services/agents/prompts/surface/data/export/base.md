# Surface: Export

A file produced from the system's data for the requester to take elsewhere.

Responsibilities:
- In a delimited text export, every field that contains the delimiter, a double quote or a line break is enclosed in double quotes, and each double quote inside it is doubled.
- The export declares its character encoding.
- A cell whose value begins with `=`, `+`, `-`, `@`, a tab or a carriage return is written prefixed with a single quote.
- Dates and times are written in ISO 8601, times with their offset from UTC.
- A large export is produced in parts or outside the request, never by holding the whole result in memory at once.

Boundary:
- The export contains only the records and fields the requester may read, under the same filters as the view it comes from.
