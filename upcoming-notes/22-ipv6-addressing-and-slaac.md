# IPv6 Addressing & SLAAC

**Date:** PENDING · **Track:** Network Layer

## Core Concepts

- **Why IPv6 exists:** IPv4's 32-bit space (~4.3 billion addresses) is exhausted. **IPv6** uses **128-bit addresses** written as 8 groups of 4 hex digits separated by colons (e.g., `2001:0db8:85a3:0000:0000:8a2e:0370:7334`).
- **Two compression rules:**
  1. Omit leading zeros in each 16-bit group (`0db8` → `db8`).
  2. Replace **one** contiguous sequence of all-zero groups with `::` (`2001:db8:85a3::8a2e:370:7334`).
- **Essential IPv6 address types:**
  - **Global Unicast (`2000::/3`):** Publicly routable internet addresses.
  - **Unique Local (`fc00::/7`, typically `fd00::/8`):** Private internal routing (similar to RFC 1918).
  - **Link-Local (`fe80::/10`):** Automatically configured on every IPv6 interface; only valid on the local link (used for routing next-hops and Neighbor Discovery).
  - **Loopback (`::1/128`)** and **Unspecified (`::/128`)**.
- **NDP & SLAAC (no ARP, no broadcasts!):** IPv6 replaces ARP with **Neighbor Discovery Protocol (NDP)** over ICMPv6 multicast. With **SLAAC (Stateless Address Autoconfiguration)**, a host learns the `/64` prefix from a router's **Router Advertisement (RA)** and generates its own IPv6 address without needing DHCPv6.

## Useful Linux & Lab Commands

```bash
# View IPv6 addresses on Linux interfaces
ip -6 -br addr

# View IPv6 routing table and neighbor cache
ip -6 route
ip -6 neigh show

# Ping IPv6 loopback or link-local address (link-local needs %interface)
ping -6 -c 3 ::1
```

## Quick Self-Check

1. **How many bits are in an IPv6 address, and what is the standard LAN prefix length?**
   **128 bits**, with **`/64`** as the standard subnet prefix for LANs and SLAAC.
2. **Why can `::` only appear once in a shortened IPv6 address?**
   Because if `::` appeared twice, a parser could not tell how many zero groups each `::` represents.
3. **Which IPv6 address range is always present on an active IPv6 interface for local link communication?**
   **Link-Local (`fe80::/10`)**.
