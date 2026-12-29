# Common Network Ports & Protocols

**Date:** PENDING · **Track:** Core Protocols

## Core Concepts

- **Port range (16-bit: `0–65535`):**
  - **Well-known ports (`0–1023`):** Standard system services (require elevated privileges to bind on Linux).
  - **Registered ports (`1024–49151`):** Vendor/application ports (databases, containers, APIs).
  - **Dynamic / Ephemeral ports (`49152–65535`):** Temporary client source ports assigned by the OS.
- **High-frequency ports every Network & IT Support engineer should know:**

| Port / Proto | Service | Purpose |
| --- | --- | --- |
| `20/21 tcp` | FTP | File Transfer (unencrypted) |
| `22 tcp` | SSH / SFTP / SCP | Encrypted remote shell & file transfer |
| `23 tcp` | Telnet | Unencrypted remote terminal (avoid) |
| `25 tcp` | SMTP | Server-to-server email delivery |
| `53 udp/tcp` | DNS | Domain name resolution (`UDP` queries, `TCP` zone transfers/large replies) |
| `67/68 udp` | DHCP | Dynamic IP & gateway assignment |
| `80 tcp` | HTTP | Unencrypted web traffic |
| `123 udp` | NTP | Network clock synchronization |
| `161/162 udp` | SNMP | Device monitoring & traps |
| `443 tcp` | HTTPS | TLS-encrypted web traffic |
| `3389 tcp/udp` | RDP | Windows Remote Desktop |

- **Security takeaway:** Seeing unexpected high ports (like `25000/tcp` MicroK8s `cluster-agent` in Project 2) during a service inventory signals an unnecessary attack surface that should be disabled or firewalled.

## Useful Linux & Lab Commands

```bash
# Look up a port in Linux /etc/services
grep -E "^(ssh|dns|domain|https)\b" /etc/services

# Show listening ports without converting port numbers to names
ss -tulpn

# Verify local UFW firewall rules and allowed ports
sudo ufw status numbered
```

## Quick Self-Check

1. **Which ports and transport protocol does DHCP use?**
   **UDP ports `67` (server) and `68` (client)**.
2. **Why does DNS use both UDP/53 and TCP/53?**
   Standard lookups use fast **UDP/53**; zone transfers (`AXFR`) and responses exceeding UDP payload limits fall back to **TCP/53**.
3. **Why should `23/tcp` (Telnet) be replaced by `22/tcp` (SSH)?**
   Telnet sends credentials and session data in **cleartext**, whereas SSH encrypts the entire session.
