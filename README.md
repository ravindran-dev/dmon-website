# dmonos.tech

The website of [Dmon OS](https://github.com/ravindran-dev/Dmon): static Next.js, plain CSS, no trackers.

```bash
npm ci
npm run dev          # http://localhost:3000
npm run build        # fonts, release check, pages, content policy -> out/
npm test             # release rules
npm run check        # internal links (add -- --external for the rest)
npm run test:e2e     # browser, accessibility and layout checks; needs Chrome
```

Every push to `main` is tested and deployed to GitHub Pages.

## Publish an ISO

1. Build and test the image, then upload it to SourceForge under a new file name. Never replace an existing file.
2. Add an entry to `content/releases/releases.json` with `"status": "published"` and its URL, exact bytes and SHA-256.
3. Run `node scripts/validate-release.mjs --remote`. It compares the entry with the hosted file without downloading the ISO.
4. Update `status` labels in `lib/features.ts` and `content/roadmap.json`, then push.

The download page, home page and feed follow that file. `superseded` keeps a release in the history, `withdrawn` removes its download, `draft` hides it.

## Domain

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| CNAME | `www` | `ravindran-dev.github.io` |

Remove the parking `A` records for `@` and `www`. Leave MX and TXT records alone. When GitHub has issued the certificate, turn on **Enforce HTTPS** in the Pages settings.

To roll back, revert the commit and push, or re-run the last good deployment from the Actions tab.

## Notes

- Cabinet Grotesk and Satoshi may be self-hosted but not redistributed, so the build downloads them from Fontshare. Do not commit `public/fonts`.
- Screenshots come from an isolated demo session of the current source. See `docs/product-evidence.md`.
