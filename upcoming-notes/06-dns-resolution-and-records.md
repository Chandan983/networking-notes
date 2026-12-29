# DNS Resolution & Record Types

**Date:** PENDING · **Track:** Core Protocols

## Core Concepts

- **What DNS does:** **Domain Name System (DNS)** translates human-readable domain names (e.g., `github.com`) into IP addresses (IPv4/IPv6) and service records.
- **Step-by-step recursive resolution:**
  1. Client checks local **hosts file** and **OS DNS cache**.
  2. Query goes to the configured **recursive resolver** (e.g., router, ISP, `1.1.1.1`, or `8.8.8.8`).
  3. If uncached, the resolver queries a **Root server (`.`)** → **TLD server (`.com`)** → **Authoritative nameserver** for the domain.
  4. Resolver caches the answer for its **TTL (Time to Live)** and returns it to the client.
- **Essential DNS record types:**
  - `A`: Maps hostname → **IPv4** address.
  - `AAAA`: Maps hostname → **IPv6** address.
  - `CNAME`: Alias pointing one domain name to another canonical name.
  - `MX`: Mail exchanger servers for receiving domain email.
  - `NS`: Authoritative nameservers for the DNS zone.
  - `TXT`: Arbitrary text (used for SPF, DKIM, domain verification).
  - `PTR`: Reverse DNS mapping (**IP → hostname**).

## Useful Linux & Lab Commands

```bash
# Query A record using dig
dig github.com A +short

# Query MX and TXT records
dig example.com MX +noall +answer

# Perform reverse DNS (PTR) lookup
dig -x 8.8.8.8 +short

# Windows DNS query & local cache flush
nslookup github.com
ipconfig /flushdns
```

## Quick Self-Check

1. **What is the difference between an `A` record and a `CNAME` record?**
   An `A` record maps a name directly to an **IPv4 address**; a `CNAME` maps an alias name to **another domain name**.
2. **Which DNS record type is used for reverse lookups (`IP → hostname`)?**
   A **`PTR` (Pointer)** record.
3. **What role does TTL play in DNS?**
   **TTL** tells resolvers and clients how many seconds they may cache a DNS record before querying again.
