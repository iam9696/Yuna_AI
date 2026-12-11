# Technology: SWR review

Code that uses SWR 2 is defective when:
- `useSWR` is called under a condition instead of receiving a `null` key;
- a fetcher returns normally from a response with an error status;
- the fetcher uses an argument the key does not hold, or expects the parts of an array key as separate arguments;
- a write to the server changes data that some key reads and nothing revalidates or updates that key.
