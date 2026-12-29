# Access Control Lists (Standard & Extended ACLs)

**Date:** PENDING · **Track:** Network Security & CCNA

## Core Concepts

- **What an ACL is:** A sequential list of `permit` / `deny` rules applied to a router/firewall interface (`inbound` or `outbound`) to filter traffic or classify packets (for NAT/QoS).
- **Top-down evaluation & Implicit Deny:** Packets are checked **line by line from top to bottom** — **first match wins**. Every ACL ends with an invisible **`implicit deny any`** (if no rule matches, the packet is dropped).
- **Standard vs Extended ACLs:**
  - **Standard ACL (`1–99`, `1300–1999`):** Filters **only by Source IP**. Place **closest to the destination** so you don't accidentally block other destinations from that source.
  - **Extended ACL (`100–199`, `2000–2699`):** Filters by **Protocol, Source IP, Destination IP, and TCP/UDP Ports**. Place **closest to the source** to drop unwanted traffic early.
- **Wildcard Masks:** Unlike subnet masks (`1` = match, `0` = ignore), ACL wildcard masks invert the logic: **`0` = must match bit**, **`1` = don't care** (e.g., `/24` wildcard is `0.0.0.255`; single host `0.0.0.0` = `host`).

## Useful Cisco IOS Commands

```text
! Named Extended ACL: Allow SSH only from Kali (.3) to Ubuntu (.5), block other SSH
ip access-list extended LAB-SSH-FILTER
 permit tcp host 192.168.100.3 host 192.168.100.5 eq 22
 deny tcp any host 192.168.100.5 eq 22
 permit ip any any

! Apply inbound on an interface and verify hit counts
interface GigabitEthernet0/0
 ip access-group LAB-SSH-FILTER in
show access-lists
```

## Quick Self-Check

1. **What happens if a packet matches none of the explicit rules in an ACL?**
   It is dropped by the **`implicit deny any`** at the end of every ACL.
2. **Where should Standard ACLs vs Extended ACLs be placed?**
   Standard ACLs **closest to the destination**; Extended ACLs **closest to the source**.
3. **What is the wildcard mask equivalent of subnet mask `255.255.255.0` (`/24`)?**
   **`0.0.0.255`** (first three octets must match exactly; last octet can be anything).
