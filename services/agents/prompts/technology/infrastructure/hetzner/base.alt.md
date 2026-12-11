# Technology: Hetzner Cloud

Constraints for servers and resources created on Hetzner Cloud:
- A Hetzner Cloud Firewall is attached to each server, and its inbound rules open only the ports that server serves; inbound traffic outside those rules is dropped.
- Each server gets an SSH key when it is created; none is set up for access with a root password.
- Servers talk to each other over an attached Hetzner Cloud Network, by private IP, and not through their public addresses.
- Each Volume is attached to a single server at a time, located where the Volume is.
