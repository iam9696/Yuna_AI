# Technology: Nodemailer review

Code that sends mail with Nodemailer is defective when:
- a transporter is created per message or per request instead of once and reused;
- `secure` does not match the server: `false` against a server that speaks TLS from the start, or `true` against one that upgrades with STARTTLS;
- the service starts without checking its SMTP configuration with `transporter.verify()`;
- `sendMail` receives a callback, or its promise is neither awaited nor has its rejection handled;
- an address with a display name from data is assembled into a `"Name <address>"` string instead of passed as `{ name, address }`.
