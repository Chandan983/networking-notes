# Structured Network Troubleshooting Methodology

**Date:** PENDING · **Track:** IT Support & Operations

## Core Concepts

- **Avoid random guessing:** When "the network is down," follow a repeatable OSI-layered check so you isolate whether the fault is physical, local L2/IP, DNS, firewall, or remote application.
- **Bottom-Up Troubleshooting Checklist (Layers 1 → 7):**
  1. **Physical (Layer 1):** Is the cable plugged in / Wi-Fi connected? Is interface `UP` and `LOWER_UP` (`ip link`)?
  2. **Data Link (Layer 2):** Any MAC errors/drops? Correct VLAN / VirtualBox network adapter (`Host-only` vs `NAT` vs `Bridged`)? Can you see gateway MAC in `ip neigh`?
  3. **Network (Layer 3):** Did the host get a valid IP, subnet mask, and default gateway? Test:
     - `ping 127.0.0.1` (local TCP/IP stack)
     - `ping <default-gateway>` (LAN reachability)
     - `ping 1.1.1.1` (internet routing without DNS)
  4. **Transport (Layer 4):** Is the service actually listening (`ss -tulpn`)? Is a firewall (`ufw`, Windows Firewall, cloud SG) blocking the port (`nc -zv` / `Test-NetConnection`)?
  5. **Application / DNS (Layer 7):** If `ping 1.1.1.1` works but `curl https://github.com` fails, test DNS (`dig` / `nslookup`) or check HTTP/TLS proxy settings.

## Useful Linux & Windows Commands

```bash
# Quick Linux connectivity triage
ip -br link && ip -br addr && ip route
ping -c 2 -n 192.168.100.5
nc -zv 192.168.100.5 22
dig github.com +short
```

```powershell
# Windows TCP port + route diagnostics (replaces telnet tests)
Test-NetConnection 192.168.100.5 -Port 22
ipconfig /all
```

## Quick Self-Check

1. **If `ping 8.8.8.8` succeeds but `ping google.com` fails, which layer/service is most likely broken?**
   **DNS (Layer 7)** — IP routing works, but name resolution is failing.
2. **In a VirtualBox lab, if Kali and Ubuntu can't reach each other at all, what is the first Layer 1/2 VM setting to verify?**
   Verify both VMs are attached to the **same VirtualBox network** (e.g., the same `Host-only` adapter/subnet) and their interfaces are `UP`.
3. **Why test `nc -zv <host> <port>` or `Test-NetConnection -Port` when `ping` fails?**
   Because `ping` tests ICMP, which firewalls often drop even when the actual TCP service port is open.
