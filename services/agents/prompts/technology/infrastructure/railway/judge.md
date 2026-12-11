# Technology: Railway review

A service deployed on Railway is defective when:
- it takes public traffic but listens on a fixed port, or only on localhost, instead of `0.0.0.0` at `PORT`;
- its build or deploy settings live outside `railway.json` or `railway.toml`;
- it takes traffic with no `deploy.healthcheckPath`, or with one whose route answers 200 before the service is ready;
- it holds a copied value of another service where a reference variable `${{Service.VARIABLE}}` belongs;
- it calls another service of the project through its public domain instead of the private network;
- it writes data that must survive a redeploy outside the mount path of an attached volume.
