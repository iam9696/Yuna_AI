# Technology: Nodemailer

Constraints for code that delivers mail through Nodemailer:
- One transporter, built once with `createTransport`, serves every message; sends and requests never build one of their own.
- `secure: true` goes with a server that opens in TLS, as on port 465; `secure: false` with one that upgrades through STARTTLS, as on ports 587 and 25.
- At startup the service runs `transporter.verify()` on its SMTP configuration and reports a failure right there.
- `sendMail` gets no callback: its promise is awaited, and the rejection is handled where the decision to send was made.
- A display name that comes from data travels in an address object `{ name, address }`; no code builds a `"Name <address>"` string from it.
