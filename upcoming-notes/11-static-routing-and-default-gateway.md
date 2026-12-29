# Static Routing & Default Gateway

**Date:** PENDING · **Track:** Routing & CCNA

## Core Concepts

- **What routing does:** Layer 3 routers forward packets between *different* subnets using a **routing table** (`Destination Prefix → Next-Hop IP / Exit Interface`).
- **Route lookup rules (in order of importance):**
  1. **Longest Prefix Match:** Always picks the most specific matching route (e.g., `/26` beats `/24`, which beats `0.0.0.0/0`).
  2. **Administrative Distance (AD):** When two *different* protocols learn the exact same prefix, lower AD wins:
     - Connected: `0`
     - Static: `1`
     - OSPF: `110`
     - RIP: `120`
  3. **Metric:** Tie-breaker within the same routing protocol.
- **Default Route (`0.0.0.0/0`):** "Gateway of last resort" matching any destination not explicitly in the routing table (how hosts and branch routers reach the internet).
- **Floating Static Route:** A backup static route configured with a higher AD (e.g., `ip route 0.0.0.0 0.0.0.0 203.0.113.2 120`) that enters the routing table only if the primary link fails.

## Useful Cisco IOS & Linux Commands

```text
! Cisco IOS: Static route & default route
ip route 10.20.0.0 255.255.255.0 192.168.1.2
ip route 0.0.0.0 0.0.0.0 192.168.1.1

! View routing table
show ip route
```

```bash
# View and add a static route on Linux
ip route show
sudo ip route add 10.20.0.0/24 via 192.168.100.1
```

## Quick Self-Check

1. **If a router has both `10.10.1.0/24` (OSPF, AD 110) and `10.10.1.0/25` (OSPF, AD 110), which matches `10.10.1.50`?**
   `10.10.1.0/25`, because **Longest Prefix Match** always takes precedence before AD or metric.
2. **What is the default Administrative Distance of a static route vs OSPF?**
   Static route = **`1`**, OSPF = **`110`**.
3. **What is a `0.0.0.0/0` route used for?**
   As the **default route** (gateway of last resort) for any unknown destination prefix.
