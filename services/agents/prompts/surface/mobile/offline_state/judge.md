# Surface: Offline State review

A mobile app's offline state is defective when:
- a request that fails for lack of connection shows an endless spinner or an empty list, or is not reported in text with a retry control;
- a failed refresh clears content that was already loaded;
- an action that needs the network is lost without the user being told, instead of being queued and shown as pending or disabled with its reason;
- automatic retries repeat at a fixed delay, or without a random jitter;
- a queued action carries no identifier that lets the receiving side apply it once, or sending it again on reconnection duplicates it.
