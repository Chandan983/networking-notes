# Wireless Networking: 802.11, Channels & WPA2/WPA3

**Date:** PENDING · **Track:** Wireless & CCNA

## Core Concepts

- **Shared half-duplex medium:** Unlike full-duplex switched Ethernet, Wi-Fi shares radio airspace using **CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance)** — clients listen before transmitting and use random backoff timers.
- **Frequency bands & channels:**
  - **2.4 GHz:** Longer range and better wall penetration, but slower and crowded. Only **3 non-overlapping 20 MHz channels: `1`, `6`, `11`**.
  - **5 GHz:** Higher throughput and many non-overlapping 20/40/80 MHz channels, shorter range (includes **DFS** channels shared with radar).
  - **6 GHz (Wi-Fi 6E / 7):** Wide, low-interference spectrum with mandatory WPA3.
- **Wireless security standards:**
  - **WEP / TKIP (WPA):** Broken — never use.
  - **WPA2-Personal / Enterprise (AES-CCMP):** Still widely used; **WPA2-Enterprise** uses **802.1X / RADIUS** for per-user credentials.
  - **WPA3:** Replaces PSK with **SAE (Simultaneous Authentication of Equals)** to block offline dictionary attacks and mandates **PMF (Protected Management Frames)** against deauth spoofing.
- **AP Deployment Modes:** **Autonomous AP** (configured standalone) vs **Lightweight AP (LWAPP/CAPWAP)** managed centrally by a Wireless LAN Controller (WLC).

## Useful Linux & Windows Commands

```bash
# Scan nearby Wi-Fi SSIDs, channels, and security on Linux
nmcli device wifi list

# Check active Wi-Fi link signal and bitrate
iw dev wlan0 link
```

```powershell
# Windows: View connected Wi-Fi channel, radio type, and signal
netsh wlan show interfaces
```

## Quick Self-Check

1. **Why does Wi-Fi use CSMA/CA instead of wired Ethernet's CSMA/CD?**
   Wireless radios generally cannot transmit and detect collisions on the same channel simultaneously, so Wi-Fi focuses on **collision avoidance** plus link-layer ACKs.
2. **Which three 20 MHz channels in the 2.4 GHz band do not overlap?**
   Channels **`1`**, **`6`**, and **`11`**.
3. **What major security weakness in WPA2-PSK does WPA3's SAE fix?**
   WPA3's **SAE** prevents attackers from capturing a 4-way handshake to run **offline dictionary/brute-force attacks** on the Wi-Fi passphrase.
