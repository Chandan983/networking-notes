# Spanning Tree Protocol (STP)

**Date:** PENDING · **Track:** Switching & CCNA

## Core Concepts

- **Why STP exists:** Redundant physical links between switches prevent single points of failure, but Layer 2 Ethernet frames have **no TTL**. Without loop prevention, a single broadcast circles forever (**broadcast storm**), saturating links and corrupting MAC tables.
- **IEEE 802.1D / 802.1w (RSTP):** Switches exchange **BPDUs (Bridge Protocol Data Units)** every 2 seconds to build a loop-free logical tree by blocking redundant ports.
- **STP Election & Port Roles:**
  1. **Root Bridge:** Switch with the lowest **Bridge ID** (`Priority + MAC`; default priority `32768`, lowest MAC wins ties).
  2. **Root Port (RP):** On every non-root switch, the single best path (lowest root path cost) toward the Root Bridge.
  3. **Designated Port (DP):** Forwarding port on each network segment (all ports on the Root Bridge are Designated Ports).
  4. **Blocked / Alternate Port:** Redundant ports placed in **Blocking/Discarding** state to break loops (still listen to BPDUs for failover).
- **PortFast & BPDU Guard:** Enable `PortFast` on host access ports so PCs come online immediately without waiting ~30s for Listening/Learning states, paired with `BPDU Guard` to disable the port if someone plugs in a rogue switch.

## Useful Cisco IOS Commands

```text
! Inspect STP root, port roles, and states
show spanning-tree
show spanning-tree vlan 10

! Set primary root bridge cleanly on Cisco IOS
spanning-tree vlan 10 root primary

! Enable PortFast + BPDU Guard on an access port
interface GigabitEthernet0/1
 spanning-tree portfast
 spanning-tree bpduguard enable
```

## Quick Self-Check

1. **Why do Layer 2 switching loops cause broadcast storms while Layer 3 loops eventually drop packets?**
   IPv4 headers have a **TTL** field that decrements at each router hop; Ethernet Layer 2 frames have **no TTL**, so broadcasts loop indefinitely.
2. **How does STP break ties if two switches have the default priority (`32768`)?**
   The switch with the **lowest base MAC address** becomes the Root Bridge.
3. **Why should `BPDU Guard` always be paired with `PortFast` on user ports?**
   Because `PortFast` skips STP delay checks; if a switch is accidentally plugged into a `PortFast` port, `BPDU Guard` puts it in `err-disabled` to prevent a loop.
