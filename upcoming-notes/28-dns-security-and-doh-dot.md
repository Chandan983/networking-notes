# DNS Security: DNSSEC, DoH & DoT

**Date:** PENDING · **Track:** Network Security

## Core Concepts

- **Why plain DNS (`UDP 53`) is vulnerable:** Classic DNS queries and responses are **unencrypted** and **unsigned**. Anyone on the local path (open Wi-Fi, compromised router, ISP) can read which domains you visit or inject spoofed answers (**DNS spoofing / cache poisoning**).
- **Three complementary protections:**
  - **DoT (DNS over TLS, `TCP 853`):** Encrypts DNS queries between your device/resolver and the upstream DNS server using a dedicated TLS port (easy for network firewalls to identify/manage).
  - **DoH (DNS over HTTPS, `TCP 443`):** Wraps DNS queries inside standard HTTPS requests (blends with normal web traffic; widely used by modern browsers).
  - **DNSSEC (DNS Security Extensions):** Digitally **signs** DNS records (`RRSIG`, `DNSKEY`, `DS`) with asymmetric cryptography so resolvers can verify answers weren't forged or tampered with — **note:** DNSSEC ensures **integrity/authenticity**, *not* privacy/encryption.
- **Security monitoring note:** Attackers sometimes abuse DNS tunneling or rogue DoH resolvers to bypass corporate DNS filtering (`pi-hole` / DNS sinkholes), so enterprise networks often enforce internal resolvers.

## Useful Linux & Lab Commands

```bash
# Check DNSSEC validation flag ('ad' = Authenticated Data) with dig
dig +dnssec cloudflare.com A

# Verify system DNS resolver & DoT configuration on Ubuntu systemd-resolved
resolvectl status

# Test DNS over TLS (DoT) reachability on port 853
nc -zv 1.1.1.1 853
```

## Quick Self-Check

1. **Does DNSSEC encrypt your DNS queries so an ISP cannot see what site you visit?**
   **No** — DNSSEC provides **cryptographic integrity and authenticity** (preventing forged records), while **DoT** and **DoH** provide **encryption/privacy**.
2. **Which ports do DoT and DoH use?**
   **DoT** uses **`TCP 853`**; **DoH** uses **`TCP 443`** (HTTPS).
3. **In `dig +dnssec` output, which header flag confirms the recursive resolver validated the DNSSEC signature?**
   The **`ad` (Authenticated Data)** flag.
