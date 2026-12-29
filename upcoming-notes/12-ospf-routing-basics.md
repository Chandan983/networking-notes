# OSPF Routing Basics

**Date:** PENDING · **Track:** Routing & CCNA

## Core Concepts

- **What OSPF is:** **Open Shortest Path First (OSPF)** is a link-state interior gateway protocol (IGP, IP protocol `89`, AD `110`). Routers exchange **LSAs (Link-State Advertisements)** to build a complete topology map (**LSDB**) and compute loop-free shortest paths using **Dijkstra's SPF algorithm**.
- **Metric (Cost):** Based on interface bandwidth: `Cost = Reference Bandwidth / Interface Bandwidth` (default reference is `100 Mbps`, often raised to `10000+ Mbps` on gigabit networks via `auto-cost reference-bandwidth`).
- **Areas & Backbone:** Multi-area OSPF requires **Area 0 (Backbone Area)**; all non-zero areas must connect to Area 0 through an **ABR (Area Border Router)**.
- **OSPF Neighbor Requirements (must match to form adjacency):**
  - Same Area ID and subnet/mask on the link
  - Same Hello/Dead timers (default `10s / 40s` on broadcast Ethernet)
  - Unique **Router ID (`RID`)**
  - Matching authentication and MTU (`exstart` stalls often point to MTU mismatch)
- **DR / BDR Election:** On multi-access Ethernet segments, routers elect a **Designated Router (DR)** and **Backup DR (BDR)** to prevent full-mesh LSA flooding (`224.0.0.5` all-OSPF, `224.0.0.6` DR/BDR).

## Useful Cisco IOS Commands

```text
! Configure single-area OSPF (Area 0)
router ospf 1
 router-id 1.1.1.1
 network 192.168.100.0 0.0.0.255 area 0
 passive-interface GigabitEthernet0/1

! Verify OSPF neighbors, database, and routes
show ip ospf neighbor
show ip ospf interface brief
show ip route ospf
```

## Quick Self-Check

1. **What algorithm and metric does OSPF use to choose best paths?**
   **Dijkstra's SPF algorithm** with **Cost** (inversely proportional to interface bandwidth).
2. **Which OSPF area must all other areas connect to?**
   **Area 0 (Backbone Area)**.
3. **Why is `passive-interface` configured on LAN host-facing interfaces?**
   It still advertises the subnet into OSPF while stopping unnecessary Hello packets from being sent toward end-user hosts.
