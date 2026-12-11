# Technology: Nodemailer

Constraints for code that sends mail with Nodemailer:
- The transporter is created once with `createTransport` and reused for every message; no send or request creates its own.
- `secure` is `true` for a server that speaks TLS from the start, as on port 465, and `false` for one that upgrades with STARTTLS, as on ports 587 and 25.
- The SMTP configuration is checked with `transporter.verify()` when the service starts, and a failure is reported there.
- `sendMail` is called without a callback and its promise is awaited, with the rejection handled where the send is decided.
- An address with a display name taken from data is passed as an object `{ name, address }`, never assembled into a `"Name <address>"` string.
