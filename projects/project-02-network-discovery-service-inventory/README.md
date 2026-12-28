# Project 2: Network Discovery & Service Inventory

**Author:** Chandan Patel · **Level:** Beginner · **Date:** 28 December 2026

## Objective

Build a small private lab, discover its hosts and services with Nmap within the authorised scope, restrict unnecessary exposure and retest.

## Scope

- **Network:** `192.168.100.0/24` (VirtualBox Host-only, private lab)
- **Learner-owned VMs:** Kali Linux (`192.168.100.3`) and Ubuntu Server 24.04 (`192.168.100.5`)
- Only TCP ports were scanned. UDP was not tested.
- Hosts `.2` and `.4` were included in host discovery only.

## Lab Network Diagram

```text
VirtualBox Host-only network 192.168.100.0/24
--------------------------------------------------
|           |             |              |
.2          .3            .4             .5
DHCP server Kali Linux    Windows host   Ubuntu
(likely)    (scanner)     (likely)       Server
```

## Commands Used

```bash
sudo nmap -sn -n 192.168.100.0/24 -oN hosts.txt
sudo nmap -p- -sV -n 192.168.100.3 -oN kali-report.txt
sudo nmap -p- -sV -n 192.168.100.5 -oN nmap-report.txt
sudo nmap -p- -sV -n 192.168.100.5 -oN after-fix.txt
```

## Service Inventory (Before Remediation)

| Host | Port | Service | Version |
| --- | --- | --- | --- |
| Kali `.3` | `22/tcp` | SSH | OpenSSH 10.6p2 Debian |
| Ubuntu `.5` | `22/tcp` | SSH | OpenSSH 9.6p1 Ubuntu |
| Ubuntu `.5` | `25000/tcp` | HTTPS (MicroK8s `cluster-agent`) | Golang `net/http` server |

## Findings

- **Port 25000 (`cluster-agent`):** A Kubernetes cluster management service that was not required. It should not be exposed.
- **Port 22 on Ubuntu:** Needed for remote administration, but only from trusted hosts.
- **Port 22 on Kali:** Should be disabled when remote login is not needed.

## Remediation

1. Disabled MicroK8s:

   ```bash
   sudo snap disable microk8s
   ```

2. Restricted the Ubuntu firewall (UFW) to deny incoming traffic and allow SSH from Kali:

   ```bash
   sudo ufw default deny incoming
   sudo ufw allow from 192.168.100.3 to any port 22 proto tcp
   sudo ufw enable
   ```

## Retest Result (Ubuntu `.5`)

| Item | Before | After |
| --- | --- | --- |
| `22/tcp` | `open` | `open` |
| `25000/tcp` | `open` | `filtered` |
| Other TCP ports | `closed` | `filtered` |

> **Note:** The retest was run from Kali. It does not prove that other source addresses are blocked from SSH; that should be checked with `sudo ufw status`.

## Segmentation Recommendations

- Keep the lab on an isolated Host-only network.
- In a larger network, place servers and management services in separate VLANs or subnets.
- Re-scan after every configuration change.

## Key Learning

TCP/IP addressing, ports and their states (`open`, `closed`, `filtered`), Nmap host and service discovery, service inventory, network boundaries and safe testing within an authorised scope.
