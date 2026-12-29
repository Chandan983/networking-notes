# VLANs & 802.1Q Trunking

**Date:** PENDING · **Track:** Switching & CCNA

## Core Concepts

- **What a VLAN is:** A **Virtual LAN (VLAN)** logically segments a single physical Layer 2 switch into multiple isolated **broadcast domains** (`VLAN IDs 1–4094`). Devices in different VLANs cannot communicate directly without a **Layer 3 router / SVI** (Inter-VLAN routing).
- **Access vs Trunk ports:**
  - **Access port:** Belongs to **one** VLAN (connects end hosts like PCs, printers, servers). Frames stay untagged on the wire to the host.
  - **Trunk port:** Carries traffic for **multiple** VLANs between switches or from a switch to a router/hypervisor.
- **IEEE 802.1Q Tagging:** Inserts a **4-byte tag** into the Ethernet frame header containing the 12-bit **VLAN ID (VID)** and 3-bit priority (**CoS**).
- **Native VLAN:** The one VLAN on an 802.1Q trunk sent **untagged** (default is `VLAN 1`, best practice is to change it to an unused VLAN and match it on both ends to prevent VLAN hopping).
- **Router-on-a-Stick vs Layer 3 Switch:**
  - **Router-on-a-Stick:** Uses 802.1Q subinterfaces on a router (e.g., `g0/0.10`, `g0/0.20`).
  - **L3 Switch:** Uses **SVIs (`interface vlan 10`)** for wire-speed inter-VLAN routing.

## Useful Cisco IOS & Linux Commands

```text
! Cisco IOS: Configure an access port in VLAN 10
interface GigabitEthernet0/1
 switchport mode access
 switchport access vlan 10

! Cisco IOS: Configure an 802.1Q trunk port
interface GigabitEthernet0/24
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
```

```bash
# Create an 802.1Q VLAN subinterface on Linux
sudo ip link add link eth0 name eth0.10 type vlan id 10
```

## Quick Self-Check

1. **How many bytes does an IEEE 802.1Q tag add to an Ethernet frame?**
   **4 bytes** (making a standard max Ethernet frame 1522 bytes with headers).
2. **Can two PCs in VLAN 10 and VLAN 20 on the same switch ping each other without routing?**
   **No** — each VLAN is a separate broadcast domain and subnet, requiring a Layer 3 router or L3 switch (SVI).
3. **What happens if the Native VLAN mismatches on two connected trunk ports?**
   Traffic can leak between VLANs or trigger spanning-tree/CDP mismatch warnings and security risks.
