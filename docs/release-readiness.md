# Release readiness

- **Website:** ready. Checks run on every push.
- **ISO:** 0.3.0-preview.2 (2026-12-25), built from Dmon 35aaea7, tested in virtual machines and published on SourceForge.
- **Video:** `/install/` shows a launch film with every step, recorded from 0.3.0-preview.1 in a virtual machine; the installer steps are the same. Original music made for it, no speech; captions included.

| Open point | Owner action |
| --- | --- |
| Installs on physical hardware | Try the stick on a spare computer |
| ISO signature | Create a release signing key and publish its fingerprint |
| Private security reports | Turn on private vulnerability reporting in the Dmon repository, then update `/security` |
| Developer page wording | Confirm the first-person text |
| Gaming Hub banner artwork | Confirm its origin and licence |
| Security headers | GitHub Pages cannot send them. The content policy is a meta tag; frame blocking needs another host or a proxy |
