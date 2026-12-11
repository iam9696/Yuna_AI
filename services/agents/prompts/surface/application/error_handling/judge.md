# Surface: Error Handling review

Error handling is defective when:
- a message shown to the user contains a stack trace, a query, an internal path or raw exception text;
- a caught error leaves no record with its detail for the operator;
- the user's message does not say what failed, or gives no next step;
- a failure in one region of the screen takes down the rest of it;
- an error is caught and discarded without being handled, reported or passed on.
