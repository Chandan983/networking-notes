# Host Firewalls: UFW & iptables / nftables

**Date:** PENDING · **Track:** Network Security & Linux

## Core Concepts

- **Defense-in-depth:** Even on a private lab subnet, hosts should only expose needed ports. **UFW (Uncomplicated Firewall)** provides a clean front-end on Ubuntu/Debian over Linux `nftables` / `iptables`.
- **Stateful packet filtering:** Modern host firewalls track connection state (`NEW`, `ESTABLISHED`, `RELATED`). Allowing incoming `22/tcp` from `.3` automatically allows the server's return packets back to `.3`.
- **Default policies:**
  - `ufw default deny incoming` — blocks unsolicited inbound connections unless explicitly allowed.
  - `ufw default allow outgoing` — allows the host to initiate outbound traffic (tightened in high-security zones).
- **Rule order matters:** Like ACLs, rules are evaluated top-to-bottom (`ufw insert 1 ...` places an urgent rule at the top).
- **Connection to Lab Practice (Project 2):**
  - Allowing `22/tcp` **only from `192.168.100.3`** (`sudo ufw allow from 192.168.100.3 to any port 22 proto tcp`) minimizes lateral movement compared to `ufw allow ssh` (which opens SSH to `Anywhere`).

## Useful Linux Commands

```bash
# Safe baseline setup (allow admin SSH BEFORE enabling!)
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow from 192.168.100.3 to any port 22 proto tcp
sudo ufw enable

# Inspect numbered rules and logging
sudo ufw status verbose
sudo ufw status numbered

# Delete rule #2 safely
sudo ufw delete 2
```

## Quick Self-Check

1. **Why should you add your SSH allow rule *before* running `sudo ufw enable` on a remote server?**
   If `default deny incoming` is active without an SSH rule, enabling UFW can **lock out** your current or next SSH session.
2. **What is the security difference between `ufw allow 22/tcp` and `ufw allow from 192.168.100.3 to any port 22 proto tcp`?**
   The first opens SSH to **every source IP** (`Anywhere`); the second restricts SSH strictly to the trusted admin host **`192.168.100.3`**.
3. **Why did Nmap report `filtered` instead of `closed` after enabling UFW?**
   UFW's `deny` policy silently **drops** packets instead of replying with TCP `RST`.
