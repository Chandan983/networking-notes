# SSH Key Authentication & Server Hardening

**Date:** PENDING · **Track:** Linux & Security

## Core Concepts

- **How SSH secures remote admin:** **Secure Shell (SSH, `22/tcp`)** encrypts authentication, terminal commands, and file transfers (`scp`, `sftp`) so credentials never cross the network in plaintext.
- **Public-key authentication vs passwords:**
  - Generate an asymmetric keypair (`Ed25519` recommended) on your client (`~/.ssh/id_ed25519` private key stays on client; `~/.ssh/id_ed25519.pub` goes into server's `~/.ssh/authorized_keys`).
  - Eliminates brute-force password guessing risks.
- **Essential `/etc/ssh/sshd_config` hardening:**
  - `PermitRootLogin no` — force login as a regular user then `sudo`.
  - `PasswordAuthentication no` — only allow keys (test key login *before* disabling passwords!).
  - `MaxAuthTries 3` — limit auth attempts per connection.
  - Combine with **UFW source-IP restriction** (or a jump host/VPN) so `22/tcp` isn't exposed to the whole network.
- **Permission pitfall:** OpenSSH ignores keys if `~/.ssh` is not `700` or `~/.ssh/authorized_keys` is writable by group/others (should be `600`).

## Useful Linux Commands

```bash
# Generate an Ed25519 SSH keypair on the client (Kali / Windows)
ssh-keygen -t ed25519 -C "chandan-lab"

# Copy public key to Ubuntu Server
ssh-copy-id chandan@192.168.100.5

# Validate sshd_config syntax before reloading SSH!
sudo sshd -t && sudo systemctl reload ssh
```

## Quick Self-Check

1. **Which file on the SSH server stores trusted client public keys?**
   `~/.ssh/authorized_keys` (with strict `600` permissions, inside a `700` `~/.ssh` directory).
2. **Why should you run `sudo sshd -t` before restarting `ssh` after editing `/etc/ssh/sshd_config`?**
   `sshd -t` validates config syntax so a typo won't prevent the SSH daemon from restarting and lock you out.
3. **Why is `PermitRootLogin no` recommended?**
   It forces attackers to know a valid username *plus* credentials, and creates an audit trail via `sudo` logs.
