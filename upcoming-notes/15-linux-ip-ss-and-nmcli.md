# Linux Networking CLI: ip, ss & nmcli

**Date:** PENDING · **Track:** Linux Administration

## Core Concepts

- **Modern `iproute2` replaces `net-tools`:** On modern Ubuntu/Debian/RHEL systems, **`ip`** and **`ss`** replace legacy `ifconfig`, `route`, and `netstat`.
- **`ip` subcommands:**
  - `ip addr` (`ip a`): View or configure IP addresses and interfaces.
  - `ip link`: Check physical link status (`UP`/`LOWER_UP`), MTU, and MAC addresses.
  - `ip route` (`ip r`): View/manage kernel routing table and default gateway.
  - `ip neigh`: Inspect ARP/NDP neighbor cache.
- **`ss` (Socket Statistics):** Fast kernel-level tool to inspect listening ports and active connections (`-t` TCP, `-u` UDP, `-l` listening, `-p` process, `-n` numeric ports/IPs).
- **`nmcli`:** Command-line controller for NetworkManager on Linux desktops and servers (manage Ethernet/Wi-Fi profiles, static IPs, DNS).

## Useful Linux Commands

```bash
# Compact interface + IP summary
ip -br addr

# Show all listening TCP & UDP sockets with process PIDs/names
sudo ss -tulpn

# Show active established TCP connections
ss -tan state established

# Check NetworkManager devices and connection profiles
nmcli device status
nmcli connection show

# Test which source IP and interface Linux uses to reach a target
ip route get 192.168.100.5
```

## Quick Self-Check

1. **What does `sudo ss -tulpn` show?**
   All **listening TCP (`-t`) and UDP (`-u`) sockets (`-l`)**, with **process names/PIDs (`-p`)** and **numeric IPs/ports (`-n`)**.
2. **Which command shows which interface and next-hop gateway Linux will pick for `8.8.8.8`?**
   `ip route get 8.8.8.8`.
3. **Why use `-n` with `ss`, `ip`, or `nmap` during troubleshooting?**
   It skips reverse DNS lookups, making output faster and preventing hangs if DNS is broken.
