# Switch Security: Port Security & DHCP Snooping

**Date:** PENDING · **Track:** Switching & Security (CCNA)

## Core Concepts

- **Layer 2 attacks on LANs:** Without switch-level protections, an attacker plugged into an office jack can flood fake source MACs (**MAC flooding** to turn the switch into a hub), run a rogue DHCP server (**DHCP starvation / spoofing**), or forge ARP replies (**ARP spoofing / MITM**).
- **Port Security:** Limits how many (or which specific) MAC addresses can connect on an access switchport:
  - **Violation modes:**
    - `shutdown` (default): Disables port (`err-disabled`) and logs an alert.
    - `restrict`: Drops rogue frames and logs/increments counter while keeping port up.
    - `protect`: Drops rogue frames silently.
- **DHCP Snooping:** Marks uplinks to the real DHCP server as **`trusted`** and all user access ports as **`untrusted`**. Switches drop `DHCP Offer/ACK` packets arriving on untrusted ports and record valid leases in the **DHCP Snooping Binding Table**.
- **Dynamic ARP Inspection (DAI):** Uses the DHCP Snooping Binding Table to validate ARP packets on untrusted ports, blocking ARP spoofing attacks.

## Useful Cisco IOS Commands

```text
! Enable Port Security (max 2 MACs, sticky learning, shutdown violation)
interface GigabitEthernet0/1
 switchport mode access
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation shutdown

! Enable DHCP Snooping on VLAN 10 and trust only the uplink
ip dhcp snooping
ip dhcp snooping vlan 10
interface GigabitEthernet0/24
 ip dhcp snooping trust
```

## Quick Self-Check

1. **In DHCP Snooping, should a normal user PC switchport be configured as `trusted` or `untrusted`?**
   **`untrusted`** (default) — only ports leading toward the legitimate DHCP server should be `trusted`.
2. **What is the default violation mode for Cisco Port Security, and what does it do?**
   **`shutdown`** — it puts the port into **`err-disabled`** state and drops all traffic until remediated.
3. **Which table does Dynamic ARP Inspection (DAI) rely on to detect spoofed ARP replies?**
   The **DHCP Snooping Binding Table** (mapping valid `MAC ↔ IP ↔ VLAN ↔ Port`).
