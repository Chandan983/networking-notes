# Windows Networking Admin: PowerShell & netsh

**Date:** PENDING · **Track:** Windows Administration

## Core Concepts

- **Modern PowerShell (`NetTCPIP` / `DnsClient`) vs legacy CMD tools:** Windows still ships `ipconfig`, `tracert`, `arp`, and `netstat`, while PowerShell cmdlets return structured objects that are easy to filter and automate in IT Support workflows.
- **Key Windows diagnostic tools:**
  - `Get-NetIPAddress` / `Get-NetIPConfiguration`: Full IPv4/IPv6 addresses, prefix length, default gateway, and DNS servers.
  - `Test-NetConnection` (`tnc`): Tests ICMP reachability, **TCP port connectivity** (`-Port`), and traceroute (`-TraceRoute`) without needing external tools.
  - `Resolve-DnsName`: PowerShell replacement for `nslookup` with clean record-type queries (`A`, `MX`, `TXT`, `PTR`).
  - `Get-NetTCPConnection`: PowerShell equivalent of `ss`/`netstat` showing listening/established ports + owning process PID (`Get-Process -Id ...`).
  - `Get-NetFirewallProfile` / `netsh advfirewall`: Inspect Windows Defender Firewall status across Domain, Private, and Public profiles.

## Useful Windows PowerShell Commands

```powershell
# Inspect IPv4 configuration, gateway, and DNS servers
Get-NetIPConfiguration

# Test if SSH port 22 is reachable on Ubuntu lab VM (.5)
Test-NetConnection -ComputerName 192.168.100.5 -Port 22

# List listening TCP ports and resolve owning process name
Get-NetTCPConnection -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess

# Query DNS A record and check Windows Firewall profile status
Resolve-DnsName github.com -Type A
Get-NetFirewallProfile | Select-Object Name, Enabled, DefaultInboundAction
```

## Quick Self-Check

1. **Which PowerShell cmdlet lets you test whether a specific remote TCP port (like `22` or `443`) is open?**
   `Test-NetConnection -ComputerName <host> -Port <port>`.
2. **Why does Windows Firewall behave differently on Public vs Private Wi-Fi networks?**
   Windows applies different **Network Profiles** (`Domain`, `Private`, `Public`); `Public` blocks more inbound discovery/sharing rules by default.
3. **What is the PowerShell replacement for `nslookup`?**
   `Resolve-DnsName`.
