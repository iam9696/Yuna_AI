# Surface: Error Reporting review

Error reporting is defective when:
- two kinds of failure a caller may handle differently share the same code or type, a kind has no stable code or type, or a caller must read the message text to tell them apart;
- a message omits what failed, the input it failed on, or what the caller can do next;
- an error leaves out the values that caused the failure, or includes a credential or personal data;
- an error from an internal dependency reaches the caller unchanged in its own terms, or is restated without the original error attached as its cause;
- the code ends the process over a failure the caller could recover from.
