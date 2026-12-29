# Load Balancing & Reverse Proxies

**Date:** PENDING · **Track:** Infrastructure & Architecture

## Core Concepts

- **Forward Proxy vs Reverse Proxy:**
  - **Forward Proxy:** Sits in front of **clients** (controls outbound internet access, caching, TLS inspection, filtering).
  - **Reverse Proxy:** Sits in front of **backend servers** (receives client requests on `80/443`, terminates TLS, enforces rate limits, and forwards traffic to internal app servers).
- **L4 vs L7 Load Balancing:**
  - **Layer 4 Load Balancer:** Routes based on IP + TCP/UDP port (very fast, doesn't inspect HTTP payload).
  - **Layer 7 Load Balancer (e.g., Nginx, HAProxy, Envoy, AWS ALB):** Inspects HTTP headers, cookies, and URL paths (e.g., routes `/api` to backend pool A and `/static` to pool B).
- **Common load balancing algorithms:**
  - **Round Robin / Weighted Round Robin:** Rotates requests evenly or by server capacity.
  - **Least Connections:** Sends new requests to whichever backend has the fewest active connections.
  - **IP Hash:** Consistently maps a client IP to a backend when sticky sessions are needed.
- **Health Checks:** Load balancers periodically probe backends (`/health` HTTP `200` or TCP connect) and automatically stop sending traffic to unhealthy nodes.

## Useful Linux & Lab Commands

```bash
# Test Nginx configuration syntax before reloading
sudo nginx -t && sudo systemctl reload nginx

# Inspect active Nginx/HAProxy backend listening ports
sudo ss -tlpn | grep -E "nginx|haproxy"

# Send a request with a specific Host header to test virtual-host routing
curl -i -H "Host: example.local" http://127.0.0.1/
```

## Quick Self-Check

1. **What is the key difference between a Forward Proxy and a Reverse Proxy?**
   A **forward proxy** acts on behalf of **clients** going outbound; a **reverse proxy** acts on behalf of **servers** handling inbound traffic.
2. **Why do L7 load balancers support path-based routing (`/api` vs `/images`) while L4 load balancers cannot?**
   L7 load balancers terminate TLS and parse **HTTP headers/URLs**, whereas L4 only sees **IPs and TCP/UDP ports**.
3. **What is TLS Termination at a reverse proxy?**
   Decrypting HTTPS once at the reverse proxy so backend application servers only handle internal HTTP/re-encrypted traffic and don't duplicate certificate management.
