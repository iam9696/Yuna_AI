# Technology: Hetzner Cloud review

Resources provisioned on Hetzner Cloud are defective when:
- a server has no Hetzner Cloud Firewall attached, or its inbound rules open ports the server does not serve;
- a server is created without an SSH key;
- servers reach each other over their public addresses instead of a Hetzner Cloud Network;
- a Volume is attached to more than one server, or to a server in another location.
