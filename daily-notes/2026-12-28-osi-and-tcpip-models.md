# OSI 7-Layer Model & TCP/IP Stack

**Date:** 2026-12-28 · **Track:** Networking Fundamentals

## Core Concepts

- **Why layered models exist:** Networking splits communication into independent layers so hardware, routing, transport reliability, and applications can evolve separately without breaking each other.
- **OSI 7 Layers (Top to Bottom):**
  - **7. Application:** End-user protocols (HTTP, HTTPS, SSH, DNS).
  - **6. Presentation:** Data encoding, compression, encryption (TLS/SSL, UTF-8).
  - **5. Session:** Session establishment and teardown across connections.
  - **4. Transport:** Process-to-process delivery via ports (`22/tcp`, `443/tcp`), reliability (`TCP`), or speed (`UDP`).
  - **3. Network:** Logical addressing (`IPv4`/`IPv6`) and packet routing across subnets.
  - **2. Data Link:** Local frame delivery on the same LAN using `MAC` addresses and switches (`Ethernet`, `ARP`).
  - **1. Physical:** Electrical signals, fiber light pulses, or Wi-Fi radio waves.
- **TCP/IP 4-Layer Mapping:** Combines OSI Layers 5–7 into **Application**, keeps **Transport** and **Internet** (Network), and combines Layers 1–2 into **Network Access**.
- **Connection to Lab Practice (Project 2):**
  - `nmap -sn` host discovery works at **Layer 2/3** (`ARP` on local LAN, `ICMP`/probes across IP subnets).
  - `22/tcp` (SSH) and `25000/tcp` (MicroK8s HTTPS) identify **Layer 4** TCP ports, while `-sV` fingerprints the **Layer 7** application banner.
  - `ufw allow from 192.168.100.3 to any port 22 proto tcp` filters traffic using **Layer 3** source IP + **Layer 4** destination port.

## Useful Linux & Lab Commands

```bash
# Layer 2/3 interfaces and IP addresses
ip -br addr

# Layer 3 routing table
ip route

# Layer 4 listening TCP/UDP sockets and owning processes
ss -tulpn
```

## Quick Self-Check

1. **Which OSI layer uses IP addresses vs MAC addresses?**
   IP addresses belong to **Layer 3 (Network)** for end-to-end routing; MAC addresses belong to **Layer 2 (Data Link)** for local hop-by-hop delivery.
2. **At which layer do TCP/UDP port numbers (like `22/tcp` or `53/udp`) operate?**
   **Layer 4 (Transport)** — ports identify which service or application on a host should receive the traffic.
3. **Why does `nmap -sV` need an open port first?**
   Because Nmap first completes a **Layer 4** TCP connection and then exchanges **Layer 7** service probes/banners to identify software versions.
