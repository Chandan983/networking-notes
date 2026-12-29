# HTTP Methods & Status Codes

**Date:** PENDING · **Track:** Application Layer

## Core Concepts

- **Stateless request/response protocol:** **HTTP** (`80/tcp`, or `443/tcp` over TLS) operates at Layer 7. A client sends a **Method + URI + Headers (+ optional Body)**, and the server replies with a **Status Code + Headers + Body**.
- **Common HTTP methods:**
  - `GET`: Retrieve a resource (safe & idempotent; should not modify server state).
  - `POST`: Submit data to create a resource or trigger an action (not idempotent).
  - `PUT`: Replace a target resource completely (idempotent).
  - `PATCH`: Partially update a resource.
  - `DELETE`: Remove a resource.
  - `HEAD`: Same as `GET`, but returns only headers (useful for quick health/size checks).
- **Status code classes:**
  - `2xx` (**Success**): `200 OK`, `201 Created`, `204 No Content`.
  - `3xx` (**Redirect**): `301 Moved Permanently`, `302 Found`, `304 Not Modified`.
  - `4xx` (**Client Error**): `400 Bad Request`, `401 Unauthorized` (unauthenticated), `403 Forbidden` (authenticated/blocked, no permission), `404 Not Found`, `429 Too Many Requests`.
  - `5xx` (**Server Error**): `500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable`, `504 Gateway Timeout`.

## Useful CLI Commands

```bash
# Inspect HTTP response status and headers only
curl -I https://chandan983.github.io/Portfolio-Website/

# Verbose request/response trace (DNS, TCP, TLS, HTTP headers)
curl -v https://api.github.com/users/Chandan983

# Check only the numeric HTTP status code
curl -s -o /dev/null -w "%{http_code}\n" https://github.com
```

## Quick Self-Check

1. **What is the difference between `401 Unauthorized` and `403 Forbidden`?**
   `401` means **authentication is missing or invalid**; `403` means the server understood who you are (or blocked the request) and **permission is denied**.
2. **What does a `502 Bad Gateway` error usually indicate?**
   An upstream proxy/load balancer received an invalid or failed response from the backend server behind it.
3. **Why use `curl -I` (`HEAD`) when testing whether a static asset or web page is reachable?**
   It fetches status and response headers without downloading the entire response body.
