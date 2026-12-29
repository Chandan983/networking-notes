# TLS, HTTPS & Digital Certificates

**Date:** PENDING · **Track:** Network Security

## Core Concepts

- **What TLS provides (`HTTPS`, `443/tcp`):** **Transport Layer Security (TLS 1.2 / 1.3)** wraps TCP streams to guarantee three properties:
  1. **Confidentiality:** Symmetric encryption (`AES-GCM`, `ChaCha20`) stops eavesdroppers from reading traffic.
  2. **Integrity:** AEAD / MAC checks detect tampering in transit.
  3. **Authentication:** X.509 **digital certificates** prove the server is really the domain you requested.
- **Asymmetric + Symmetric hybrid design:** TLS uses slower **asymmetric key exchange** (`ECDHE` for forward secrecy + `RSA`/`ECDSA` certificate signatures) during the handshake to agree on a shared session key, then switches to fast **symmetric encryption** for bulk data.
- **Certificate chain of trust:** Your browser/OS trusts a list of **Root CAs** → Root CA signs **Intermediate CA** → Intermediate CA signs the site's **Leaf Certificate** (containing its public key, SAN domain names, and validity dates).
- **Why certificate errors happen (`SEC_E_UNTRUSTED_ROOT`, expired cert, hostname mismatch):**
  - The system clock is wrong, the domain isn't in the certificate's **SAN (Subject Alternative Name)**, or a proxy/self-signed cert isn't in the client's **trust store**.

## Useful Linux & Lab Commands

```bash
# Inspect a server's TLS version, cipher, and certificate chain
openssl s_client -connect github.com:443 -servername github.com </dev/null

# Check certificate expiration dates cleanly
echo | openssl s_client -servername github.com -connect github.com:443 2>/dev/null | openssl x509 -noout -subject -issuer -dates

# Verify HTTPS connection headers with curl
curl -I https://github.com
```

## Quick Self-Check

1. **Why does TLS use asymmetric cryptography during the handshake and symmetric cryptography afterward?**
   Asymmetric crypto solves secure key exchange and identity verification without pre-shared secrets, while symmetric crypto is orders of magnitude faster for encrypting payload data.
2. **What is the role of a Certificate Authority (CA)?**
   A trusted third party that digitally signs server certificates so clients can verify a server's public key belongs to that domain.
3. **What causes `UNTRUSTED_ROOT` errors in tools like `curl` or browsers?**
   The signing Root CA (such as a self-signed cert or TLS-inspecting proxy CA) is not present in the tool's trusted root certificate store.
