# Nmap Scan Techniques & Safe Scoping

**Date:** PENDING · **Track:** Network Discovery & Security

## Core Concepts

- **Authorized scope first:** Active scanning should *only* run against systems you own or have explicit written authorization to test (like an isolated VirtualBox Host-only subnet `192.168.100.0/24`).
- **Key Nmap scan types & flags:**
  - `-sn` (**Ping / Host Discovery scan**): Finds live hosts without port scanning.
  - `-sS` (**TCP SYN / Stealth scan**, root default): Sends `SYN`, reads `SYN-ACK` (open) or `RST` (closed), sends `RST` without completing the 3-way handshake.
  - `-sT` (**TCP Connect scan**, non-root default): Completes full 3-way handshake via OS `connect()`.
  - `-sV`: Probes open ports to fingerprint **service & software versions**.
  - `-p-`: Scans all `1–65535` TCP ports (default scans only top 1000).
  - `-n`: Skips DNS resolution (faster and avoids leaking queries to DNS servers).
  - `-oN` / `-oX` / `-oA`: Saves outputs cleanly for audit trails and before/after comparisons.
- **Nmap port states:**
  - **`open`:** Service is listening and accepting connections (`SYN-ACK`).
  - **`closed`:** Host is reachable, no service listening (`RST`).
  - **`filtered`:** Firewall/packet filter is dropping probes (no reply or ICMP admin prohibited).

## Useful Lab Commands

```bash
# 1. Host discovery on a private lab subnet
sudo nmap -sn -n 192.168.100.0/24 -oN hosts.txt

# 2. Full TCP port + version inventory on one owned VM
sudo nmap -sS -p- -sV -n 192.168.100.5 -oN ubuntu-inventory.txt

# 3. Skip host discovery if ICMP/ARP ping is blocked (-Pn)
sudo nmap -Pn -sV -p 22,80,443 -n 192.168.100.5
```

## Quick Self-Check

1. **How many ports does `nmap <target>` scan by default vs with `-p-`?**
   Default scans the **top 1,000** common ports; `-p-` scans all **65,535** TCP ports.
2. **What is the difference between `-sS` and `-sT`?**
   `-sS` (SYN scan, requires root/raw sockets) stops after `SYN-ACK` with a `RST`; `-sT` completes the full 3-way handshake using the OS socket API.
3. **Why use `-oN` or `-oA` in security assessments?**
   To preserve reproducible evidence for service inventories and before/after remediation comparisons.
