# Ethernet Switching & MAC Address Tables

**Date:** PENDING · **Track:** Switching & CCNA

## Core Concepts

- **Layer 2 forwarding:** An Ethernet switch builds a **MAC address table (CAM table)** mapping `MAC address → Switch Port + VLAN` so frames go only to the intended port instead of flooding everywhere like a legacy hub.
- **How a switch handles incoming frames (Learn & Forward):**
  1. **Learn:** Reads the frame's **Source MAC** and records/refreshes `{Source MAC, Ingress Port, VLAN}` in the MAC table (typically aged out after ~300 seconds of inactivity).
  2. **Forward / Flood / Filter:**
     - **Known Unicast:** Destination MAC is in the MAC table → forwards out that single egress port.
     - **Unknown Unicast:** Destination MAC is not in the table → **floods** out all other ports in the same VLAN.
     - **Broadcast (`ff:ff:ff:ff:ff:ff`) / Multicast:** Floods out all other ports in the same VLAN.
     - **Filter:** If Destination MAC maps to the *same* port the frame arrived on, drops it.
- **Collision vs Broadcast Domains:**
  - Every switch port is its **own collision domain** (full-duplex Ethernet eliminates collisions).
  - All ports in the same VLAN share **one broadcast domain** (broken only by routers).

## Useful Cisco IOS & Linux Commands

```text
! Cisco IOS: Inspect learned MAC addresses
show mac address-table
show mac address-table dynamic vlan 10
```

```bash
# Linux bridge / switch forwarding database (FDB)
bridge fdb show
```

## Quick Self-Check

1. **Which field of an Ethernet frame does a switch use to *learn* MAC addresses?**
   The **Source MAC** address (not the destination MAC).
2. **What does a switch do when it receives an unknown unicast frame?**
   It **floods** the frame out all ports in that VLAN **except** the port it arrived on.
3. **On a modern 24-port switch with 1 VLAN, how many collision domains and broadcast domains exist?**
   **24 collision domains** (1 per port) and **1 broadcast domain**.
