# Release readiness

- **Website:** ready. Checks run on every push.
- **ISO:** the new image is not built. `/download` says so and offers the source install.

| Open point | Owner action |
| --- | --- |
| `dmonos.tech` is parked | Set the DNS records in the README |
| New ISO | Build, test in a VM, upload, then add it to `releases.json` |
| ISO signature | Create a release signing key and publish its fingerprint |
| Private security reports | Turn on private vulnerability reporting in the Dmon repository, then update `/security` |
| Donations | The UPI panel is built. Add the UPI ID and payee name to `content/donate.json` |
| Developer page wording | Confirm the first-person text |
| Gaming Hub banner artwork | Confirm its origin and licence |
| Security headers | GitHub Pages cannot send them. The content policy is a meta tag; frame blocking needs another host or a proxy |
