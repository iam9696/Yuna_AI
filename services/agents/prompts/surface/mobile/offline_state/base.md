# Surface: Offline State

How a mobile app behaves while the network is unavailable or drops.

Responsibilities:
- A request that fails for lack of connection is reported on the screen in text, with a retry control. No endless spinner and no empty list stand in for it.
- Content already loaded stays readable offline; a failed refresh does not clear it.
- An action that needs the network is either queued and shown as pending until it is sent, or disabled with its reason shown. No action is lost without the user being told.
- Automatic retries wait longer after each failure, with a random jitter added to the wait.

Boundary:
- Each queued action carries an identifier that lets the receiving side apply it once; sending it again on reconnection never duplicates it.
