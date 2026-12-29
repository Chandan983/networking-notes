# DHCP & The DORA Process

**Date:** PENDING · **Track:** Core Protocols

## Core Concepts

- **What DHCP does:** **Dynamic Host Configuration Protocol (DHCP)** automatically leases IPv4 configuration to clients: IP address, subnet mask, default gateway, DNS servers, and lease duration.
- **Ports:** Server listens on **UDP `67`**, client uses **UDP `68`**.
- **The 4-step DORA exchange:**
  1. **Discover (Client → Broadcast `255.255.255.255`):** New client (`0.0.0.0`) broadcasts looking for any DHCP server.
  2. **Offer (Server → Client):** DHCP server proposes an available IPv4 address + network parameters from its pool.
  3. **Request (Client → Broadcast):** Client formally requests the offered IP (broadcast so any other offering servers know their offer wasn't picked).
  4. **Acknowledge / ACK (Server → Client):** Server confirms the lease, starts the lease timer, and records the MAC-to-IP binding.
- **DHCP Relay (`ip helper-address`):** Since broadcasts don't cross routers, a router uses a **DHCP Relay Agent** to forward local `Discover` broadcasts as unicast packets to a central DHCP server on another subnet.
- **APIPA fallback (`169.254.0.0/16`):** If no DHCP server responds on Windows/many OSes, the host self-assigns a link-local `169.254.x.x` address (no internet routing).

## Useful Linux & Lab Commands

```bash
# View DHCP lease details on Linux (systemd-networkd / NetworkManager)
nmcli dev show eth0 | grep -i -E "IP4|DHCP"

# Release and renew DHCP lease on Windows
ipconfig /release
ipconfig /renew

# Inspect active DHCP client lease files on Ubuntu/Debian
ls -l /var/lib/dhcp/ /run/systemd/netif/leases/
```

## Quick Self-Check

1. **What does DORA stand for in DHCP?**
   **Discover, Offer, Request, Acknowledge**.
2. **If a Windows PC shows an IP like `169.254.42.10`, what happened?**
   **APIPA** kicked in because the host could not reach a DHCP server to obtain an IP lease.
3. **Why is a DHCP Relay needed in multi-VLAN enterprise networks?**
   Routers block Layer 2/3 broadcasts by default, so a relay forwards DHCP broadcasts as unicast to a centralized DHCP server.
