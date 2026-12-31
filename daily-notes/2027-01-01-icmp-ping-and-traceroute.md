# ICMP, Ping & Traceroute

**Date:** 2027-01-01 · **Track:** Networking Fundamentals

## Core Concepts

- **What ICMP is:** **Internet Control Message Protocol (ICMP)** is a Layer 3 network protocol used for diagnostics and error reporting — it does not use TCP or UDP port numbers.
- **Common ICMP message types:**
  - **Type 8 / Type 0:** Echo Request / Echo Reply (used by `ping`).
  - **Type 3:** Destination Unreachable (network, host, port unreachable, or admin prohibited).
  - **Type 11:** Time Exceeded (sent when a packet's **TTL** hits `0` at a router hop).
- **How `traceroute` works:** Sends probes starting with `TTL=1`, incrementing by `1` each round. Each router along the path decrements TTL, drops the packet at `0`, and returns **ICMP Time Exceeded**, revealing every Layer 3 hop.
- **ICMP and Firewalls:** Many hardened servers and cloud firewalls drop incoming ICMP Echo Requests (`ping`), so a failed `ping` alone does not always mean a host is down.

## Useful Linux & Lab Commands

```bash
# Send 4 ICMP echo requests without DNS lookups
ping -c 4 -n 192.168.100.5

# Trace hops numerically (Linux)
traceroute -n 8.8.8.8

# Continuous hop + packet loss view
mtr -n 1.1.1.1

# Windows equivalent of traceroute without DNS delay
tracert -d 8.8.8.8
```

## Quick Self-Check

1. **Why doesn't ICMP have source or destination port numbers?**
   Because ICMP sits at **Layer 3** alongside IP, whereas port numbers belong to **Layer 4** protocols like TCP and UDP.
2. **Which ICMP message allows `traceroute` to discover intermediate routers?**
   **ICMP Type 11 (Time Exceeded)**, returned by each router when the probe's `TTL` reaches `0`.
3. **If `ping` times out against a server, is the server definitely offline?**
   No — a firewall (like UFW or cloud security groups) may simply be blocking ICMP Echo Requests while TCP services remain open.
