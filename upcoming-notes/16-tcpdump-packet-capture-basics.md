# Packet Capture Basics with tcpdump

**Date:** PENDING · **Track:** Linux & Troubleshooting

## Core Concepts

- **Why packet captures matter:** Logs show what an application *thinks* happened; packet capture (`tcpdump` / Wireshark) shows **what actually crossed the wire** (dropped SYNs, RSTs, wrong VLAN tags, DNS failures).
- **BPF (Berkeley Packet Filter) syntax:** Keeps captures focused so you don't drown in noise:
  - `host 192.168.100.5` — traffic to or from a host
  - `net 192.168.100.0/24` — subnet filter
  - `port 22` or `portrange 80-443` — port filters
  - Protocols: `tcp`, `udp`, `icmp`, `arp`
  - Combine with `and`, `or`, `not`
- **Essential `tcpdump` flags:**
  - `-i <iface>` (`any` captures all interfaces on Linux)
  - `-nn` (do not resolve hostnames or port names)
  - `-c <N>` (stop after `N` packets)
  - `-w capture.pcap` (save raw packets for Wireshark) / `-r capture.pcap` (read saved capture)
  - `-v` / `-vv` (more detail such as TTL and IP ID)

## Useful Linux Commands

```bash
# Watch SSH traffic between Kali (.3) and Ubuntu (.5) without DNS delay
sudo tcpdump -i any -nn host 192.168.100.3 and port 22

# Capture 50 ICMP or ARP packets to verify host discovery
sudo tcpdump -i eth0 -nn -c 50 "icmp or arp"

# Save HTTP/HTTPS packets to a pcap file for Wireshark analysis
sudo tcpdump -i eth0 -nn -s 0 -w lab-traffic.pcap "tcp port 80 or tcp port 443"

# Read back a saved capture file
tcpdump -nn -r lab-traffic.pcap
```

## Quick Self-Check

1. **What does `-nn` do in `tcpdump`?**
   Disables both **hostname DNS resolution** and **port-number-to-service-name conversion**.
2. **Which option saves a capture in binary format so you can open it later in Wireshark?**
   `-w <filename>.pcap` (and `-s 0` / default snaplen ensures full packets are captured).
3. **If you run `nmap` from Kali `.3` to Ubuntu `.5` with UFW blocking `25000/tcp`, what will `tcpdump` on Ubuntu show?**
   Incoming `TCP SYN` packets arriving at `eth0` for port `25000`, with **no outgoing `SYN-ACK` or `RST` reply**.
