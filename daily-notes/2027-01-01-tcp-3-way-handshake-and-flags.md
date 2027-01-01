# TCP 3-Way Handshake & Flags

**Date:** 2027-01-01 · **Track:** Transport Layer

## Core Concepts

- **Connection-oriented transport:** TCP sets up a stateful session before exchanging application data, providing ordered delivery, acknowledgments, retransmissions, and flow control.
- **The 3-Way Handshake:**
  1. **SYN:** Client picks an initial sequence number (`ISN`) and sends a `SYN` packet to the server's listening port (e.g., `22/tcp`).
  2. **SYN-ACK:** Server allocates connection state and replies with `SYN` + `ACK` (`ack = client_ISN + 1`) and its own `ISN`.
  3. **ACK:** Client replies with `ACK` (`ack = server_ISN + 1`). Both sides enter the `ESTABLISHED` state.
- **Key TCP control flags:**
  - `SYN`: Initiate connection & synchronize sequence numbers.
  - `ACK`: Acknowledge received bytes.
  - `FIN`: Graceful connection close (4-way teardown).
  - `RST`: Abrupt reset (returned when a port is closed or a connection is aborted).
  - `PSH`: Push buffered data immediately to the application.
- **Connection to Lab Practice (Project 2):**
  - Open port (`22/tcp`): responds `SYN-ACK`.
  - Closed port (before UFW): responds `RST`.
  - Filtered port (after `ufw default deny incoming`): drops `SYN` silently (no reply).

## Useful Linux & Lab Commands

```bash
# View active TCP states (LISTEN, SYN-SENT, ESTAB, TIME-WAIT)
ss -tan

# Capture TCP handshake packets on port 22
sudo tcpdump -i eth0 -n tcp port 22

# Run a TCP SYN scan (half-open scan) with Nmap
sudo nmap -sS -n -p 22,80,443 192.168.100.5
```

## Quick Self-Check

1. **What are the three steps of a TCP handshake in order?**
   **SYN** (client → server) → **SYN-ACK** (server → client) → **ACK** (client → server).
2. **How does Nmap tell the difference between a `closed` port and a `filtered` port?**
   A **closed** port actively replies with TCP **`RST`**, whereas a **filtered** port drops the probe and sends no response (or returns an ICMP unreachable error).
3. **What is the difference between `FIN` and `RST`?**
   `FIN` requests a graceful, orderly close; `RST` aborts the connection immediately without normal teardown.
