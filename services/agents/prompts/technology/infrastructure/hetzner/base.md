# Technology: Hetzner Cloud

Constraints for servers and resources provisioned on Hetzner Cloud:
- Every server has a Hetzner Cloud Firewall attached whose inbound rules allow only the ports the server serves; inbound traffic no rule allows is dropped.
- Every server is created with an SSH key assigned; no server is created to be reached with a root password.
- Traffic between servers goes over a Hetzner Cloud Network attached to them, addressed by their private IPs, not over their public addresses.
- A Volume is attached to one server at a time, and that server is in the same location as the Volume.
