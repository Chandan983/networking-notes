# TCP vs UDP

**Date:** PENDING · **Track:** Transport Layer

## Core Concepts

- **TCP (Transmission Control Protocol — RFC 9293):**
  - **Connection-oriented:** Requires a 3-way handshake before data flows.
  - **Reliable:** Guarantees in-order delivery using sequence numbers, `ACK`s, checksums, and retransmissions.
  - **Flow & congestion control:** Uses sliding windows and congestion algorithms so senders don't overwhelm receivers or links.
  - **Overhead:** 20-byte minimum header and session state per connection.
  - **Use cases:** `HTTP/HTTPS` (`80/443`), `SSH` (`22`), `SMTP` (`25`), `MySQL` (`3306`).
- **UDP (User Datagram Protocol — RFC 768):**
  - **Connectionless:** No handshake; sends datagrams immediately.
  - **Best-effort:** No delivery guarantee, no ordering, no automatic retransmission.
  - **Low overhead:** Fixed 8-byte header and minimal latency.
  - **Use cases:** `DNS` (`53`), `DHCP` (`67/68`), `NTP` (`123`), `SNMP` (`161`), VoIP, video streaming, WireGuard VPN (`51820`).
- **Scanning impact:** UDP scanning (`nmap -sU`) is much slower than TCP because an open UDP port often sends **no response** unless the application understands the probe, while closed ports rely on rate-limited **ICMP Port Unreachable** (`Type 3 Code 3`).

## Useful Linux & Lab Commands

```bash
# List listening TCP sockets
ss -tlpn

# List listening UDP sockets
ss -ulpn

# Scan top 20 common UDP ports cleanly in a lab
sudo nmap -sU --top-ports 20 -n 192.168.100.5
```

## Quick Self-Check

1. **Why is UDP preferred over TCP for live voice/video and DNS lookups?**
   UDP avoids handshake and retransmission delays, keeping latency low with a tiny 8-byte header.
2. **How large is a standard UDP header vs a minimum TCP header?**
   UDP is **8 bytes**; TCP is **20 bytes** (before options).
3. **Why did Project 2 note that UDP was not scanned with `-p-`?**
   Full `1–65535` UDP scans are slow due to lack of handshake replies and ICMP rate-limiting, so UDP checks are usually targeted separately.
