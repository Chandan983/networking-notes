# VPN Fundamentals: WireGuard & IPsec

**Date:** PENDING · **Track:** Network Security

## Core Concepts

- **What a VPN does:** A **Virtual Private Network (VPN)** creates an encrypted Layer 3 tunnel across untrusted networks (public Wi-Fi, internet) so remote users (**Remote Access VPN**) or branch offices (**Site-to-Site VPN**) communicate as if on a private LAN.
- **Full Tunnel vs Split Tunnel:**
  - **Full Tunnel:** Sends *all* client traffic (`0.0.0.0/0`) through the VPN gateway (safer on untrusted Wi-Fi).
  - **Split Tunnel:** Sends only corporate/lab subnets (e.g., `10.50.0.0/16`) through the VPN while normal internet goes straight out locally.
- **IPsec (Traditional Enterprise Standard):**
  - Uses **IKEv2** (`UDP 500` / `4500` for NAT-T) to negotiate keys and **ESP (IP protocol `50`)** to encrypt & authenticate packets. Supports **Tunnel mode** (encrypts whole original IP packet) and **Transport mode**.
- **WireGuard (Modern Lightweight VPN):**
  - Built into the Linux kernel (`UDP 51820` default), uses modern fixed cryptography (`Curve25519`, `ChaCha20-Poly1305`), tiny codebase (~4,000 lines), and maps peers directly via public keys + `AllowedIPs` (cryptokey routing).

## Useful Linux Commands

```bash
# Inspect WireGuard interface status, peer handshakes, and transfer stats
sudo wg show

# Inspect IPsec tunnel status (strongSwan)
sudo ipsec statusall

# Check VPN virtual interface (wg0 / tun0) and routes
ip -br addr show wg0
ip route
```

## Quick Self-Check

1. **What is the difference between Split Tunneling and Full Tunneling?**
   **Full tunneling** routes all traffic (`0.0.0.0/0`) over the VPN; **split tunneling** sends only specified private subnets through the VPN.
2. **Which UDP ports does IKEv2 IPsec use when traversing NAT?**
   `UDP 500` (initial IKE negotiation) and **`UDP 4500`** (NAT Traversal / encapsulated ESP).
3. **In WireGuard, what does `AllowedIPs` control?**
   Both which destination subnets are **routed into** the peer tunnel and which source IPs the peer is **allowed to send** inside that tunnel.
