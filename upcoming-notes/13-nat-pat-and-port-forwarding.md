# NAT, PAT & Port Forwarding

**Date:** PENDING · **Track:** Core Protocols

## Core Concepts

- **Why NAT exists:** Private RFC 1918 addresses (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) cannot be routed on the public internet. **NAT (Network Address Translation)** rewrites source/destination IP addresses at the edge router.
- **Three primary types of NAT:**
  - **Static NAT (1-to-1):** Maps one private IP permanently to one public IP (common for servers needing a consistent public IP).
  - **Dynamic NAT (Pool):** Maps private IPs from a pool of public IPs (1-to-1 while in use).
  - **PAT / NAT Overload (Many-to-1):** Maps *many* private hosts to **one public IP** by tracking unique **TCP/UDP source port numbers** in the NAT translation table (what home and office routers use).
- **Port Forwarding (DNAT):** Maps an incoming port on the router's public WAN IP (e.g., `WAN_IP:443`) to an internal server's private IP and port (e.g., `192.168.1.50:443`).
- **NAT terminology (Cisco):**
  - **Inside Local:** Private IP of internal host.
  - **Inside Global:** Public IP representing that internal host to the outside.
  - **Outside Global:** Public IP of the external destination server.

## Useful Cisco IOS & Linux Commands

```text
! Cisco IOS: Inspect active NAT/PAT translations
show ip nat translations
show ip nat statistics
```

```bash
# Linux nftables / iptables view of NAT rules
sudo nft list table ip nat
sudo iptables -t nat -L -n -v
```

## Quick Self-Check

1. **How does PAT (NAT Overload) allow dozens of devices to share a single public IPv4 address?**
   By tracking **source port numbers** alongside IP addresses in its translation table so returning packets route back to the right internal host.
2. **Which NAT type maps a single external port on a router to an internal LAN server?**
   **Port Forwarding** (Destination NAT / Static PAT).
3. **In Cisco NAT terminology, what is your laptop's `192.168.1.25` LAN address called?**
   **Inside Local**.
