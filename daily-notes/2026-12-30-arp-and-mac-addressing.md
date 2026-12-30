# ARP & MAC Addressing

**Date:** 2026-12-30 · **Track:** Networking Fundamentals

## Core Concepts

- **MAC address (Layer 2):** A 48-bit (6-byte) hardware identifier written in hex (e.g., `08:00:27:4a:1c:9b`). The first 24 bits identify the vendor (**OUI**) and the last 24 bits identify the NIC.
- **Why ARP exists:** Hosts communicate by **IPv4** at Layer 3, but Ethernet frames on a local LAN require the destination **MAC address** at Layer 2. **ARP (Address Resolution Protocol)** maps a known local IPv4 address to its MAC address.
- **ARP Request vs Reply:**
  - **ARP Request:** Broadcast (`ff:ff:ff:ff:ff:ff`) to the LAN asking *"Who has `192.168.100.5`? Tell `192.168.100.3`."*
  - **ARP Reply:** Unicast reply from `.5` back to `.3` containing its MAC address, which `.3` caches in its **ARP table** with a finite TTL.
- **Default Gateway ARP:** If the destination IP is outside the local subnet, the host ARPs for its **default gateway's** MAC address, not the remote server's MAC.
- **Connection to Lab Practice (Project 2):**
  - `sudo nmap -sn -n 192.168.100.0/24` on an Ethernet/Host-only LAN relies on **ARP requests** (`ARP ping`) when run as root, which cannot be blocked by host TCP/UDP firewall rules like UFW.

## Useful Linux & Lab Commands

```bash
# View local ARP / neighbor cache on Linux
ip neigh show

# Legacy ARP table view (Linux / Windows)
arp -a

# Inspect interface MAC addresses
ip -br link

# Flush an ARP entry to retest resolution (Linux)
sudo ip neigh flush dev eth0
```

## Quick Self-Check

1. **Is an ARP Request broadcast or unicast, and what about an ARP Reply?**
   An **ARP Request** is **broadcast** (`ff:ff:ff:ff:ff:ff`), while the **ARP Reply** is normally **unicast** back to the requester.
2. **When reaching `8.8.8.8` from `192.168.100.3/24`, whose MAC address does the host ARP for?**
   The **default gateway's** MAC address (not `8.8.8.8`'s MAC), because ARP only works within the local broadcast domain.
3. **Why can `nmap -sn` still discover a host on the same LAN even with UFW `default deny incoming`?**
   Because Layer 2 **ARP** operates below Layer 3/4 IP and port filtering, so the host still responds to ARP to participate on the LAN.
