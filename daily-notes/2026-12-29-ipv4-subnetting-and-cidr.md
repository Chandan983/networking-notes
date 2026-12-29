# IPv4 Subnetting & CIDR

**Date:** 2026-12-29 · **Track:** Networking Fundamentals

## Core Concepts

- **32-bit IPv4 structure:** An IPv4 address has 32 bits split into 4 octets (8 bits each). A **subnet mask** or **CIDR prefix** (`/n`) defines which leading `n` bits identify the **network** and which remaining `32 - n` bits identify the **host**.
- **Usable host formula:** For `/0`–`/30`, usable hosts = `2^(32 - n) - 2` (reserving the all-zeros **network ID** and all-ones **broadcast address**). `/31` is used for point-to-point links (RFC 3021, 2 usable addresses), and `/32` represents a single host.
- **Fast block-size method:** In the interesting octet (e.g., 4th octet for `/24`–`/30`), `block size = 256 - mask_octet`. Subnets step by multiples of that block size (`0, block, 2*block, ...`).

| CIDR | Subnet Mask | Block Size (4th Octet) | Total IPs | Usable Hosts | Common Use |
| --- | --- | --- | --- | --- | --- |
| `/24` | `255.255.255.0` | `256` (3rd octet steps by 1) | `256` | `254` | Standard LAN / lab subnet |
| `/25` | `255.255.255.128` | `128` | `128` | `126` | Splitting a `/24` in half |
| `/26` | `255.255.255.192` | `64` | `64` | `62` | Small department / VLAN |
| `/27` | `255.255.255.224` | `32` | `32` | `30` | Compact server subnet |
| `/28` | `255.255.255.240` | `16` | `16` | `14` | Small DMZ / lab segment |
| `/30` | `255.255.255.252` | `4` | `4` | `2` | Point-to-point router link |
| `/32` | `255.255.255.255` | `1` | `1` | `1` | Single-host route or firewall rule |

- **Private IPv4 ranges (RFC 1918):**
  - `10.0.0.0/8` (`10.0.0.0` – `10.255.255.255`)
  - `172.16.0.0/12` (`172.16.0.0` – `172.31.255.255`)
  - `192.168.0.0/16` (`192.168.0.0` – `192.168.255.255`)
- **Connection to Lab Practice (Project 2):**
  - In `192.168.100.0/24`, the network ID is `192.168.100.0`, usable hosts span `.1`–`.254`, and broadcast is `192.168.100.255`. Kali (`.3`) and Ubuntu (`.5`) share the same `/24` subnet, so they reach each other directly without a router.
  - A rule like `sudo ufw allow from 192.168.100.3 to any port 22 proto tcp` restricts SSH to a single `/32` host rather than the entire `192.168.100.0/24` subnet.

## Useful Linux & Lab Commands

```bash
# Show IPv4 addresses with their CIDR prefix lengths
ip -4 -br addr

# Inspect local subnet routes and default gateway
ip route

# Calculate network, broadcast, and host range (if ipcalc is installed)
ipcalc 192.168.100.5/24

# Discover active hosts across a /24 lab range
sudo nmap -sn -n 192.168.100.0/24
```

## Quick Self-Check

1. **How many usable host IPs are in a `/26` subnet, and what is its subnet mask?**
   **62 usable hosts** (`2^6 - 2 = 62`) with subnet mask **`255.255.255.192`** and block size `64` (`.0`, `.64`, `.128`, `.192`).
2. **For `192.168.100.0/24`, what are the network address, usable host range, and broadcast address?**
   Network: `192.168.100.0`, usable hosts: `192.168.100.1` – `192.168.100.254`, broadcast: `192.168.100.255`.
3. **Why is a `/30` mask commonly used on point-to-point router links instead of `/24`?**
   A `/30` provides exactly **2 usable host IPs** (`2^2 - 2 = 2`), which matches two router interfaces on a link without wasting IP addresses.
