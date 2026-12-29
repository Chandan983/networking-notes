# Network Monitoring: Syslog, SNMP & NTP

**Date:** PENDING · **Track:** Network Operations & CCNA

## Core Concepts

- **NTP (Network Time Protocol, `UDP 123`):** Keeps routers, switches, firewalls, and servers synchronized to accurate UTC time. Accurate clocks are mandatory for correlating security logs across devices and validating TLS certificates.
- **Syslog (`UDP 514` / `TCP 6514` TLS):** Sends device status and security events to a centralized log collector. Severity levels (`0`–`7`, lowest number = most critical):
  - `0` Emergency, `1` Alert, `2` Critical, `3` Error, `4` Warning, `5` Notice, `6` Informational, `7` Debugging.
  - Remember **"Every Awesome Cisco Engineer Will Need Icecream Daily"** (`0`–`7`).
- **SNMP (Simple Network Management Protocol, `UDP 161/162`):**
  - **Polling (`GET`, `UDP 161`):** Monitoring server queries CPU, interface bandwidth, and up/down counters from device **MIBs/OIDs**.
  - **Traps / Informs (`UDP 162`):** Devices proactively push alerts when an interface drops or threshold triggers.
  - **Security:** Avoid SNMPv1/v2c plaintext community strings (`public`/`private`) in production — use **SNMPv3** (`authPriv` for SHA authentication + AES encryption).

## Useful Linux & Cisco IOS Commands

```text
! Cisco IOS: Configure NTP, Syslog, and check clock
ntp server 216.239.35.0
logging host 192.168.100.10
logging trap informational
show clock detail
```

```bash
# Check Linux NTP synchronization status
timedatectl status

# View recent SSH/firewall logs via systemd journal
sudo journalctl -u ssh --since "1 hour ago"
```

## Quick Self-Check

1. **Why is NTP critical before investigating a multi-device security incident?**
   Without synchronized timestamps, you cannot accurately correlate log events across firewalls, switches, and servers.
2. **Which Syslog severity level is more critical: Level `2` (Critical) or Level `6` (Informational)?**
   **Level `2` (Critical)** — lower Syslog numbers represent higher severity.
3. **Why should SNMPv3 (`authPriv`) replace SNMPv2c?**
   SNMPv2c sends community strings and data in **cleartext**; SNMPv3 adds cryptographic **authentication and encryption**.
