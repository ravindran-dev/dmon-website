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

<!-- about-the-author:start -->

<br />

<p align="center">
  <img src="https://raw.githubusercontent.com/ravindran-dev/ravindran-dev/main/assets/author-banner.svg" width="100%" alt="About the Author" />
</p>

<p align="center">
  <a href="https://github.com/ravindran-dev">
    <img src="https://avatars.githubusercontent.com/ravindran-dev?size=220" width="110" alt="Ravindran S" />
  </a>
</p>

<h3 align="center">Ravindran S</h3>

<p align="center">
  <b>AI &amp; ML Engineer · Linux Systems Builder · Full-Stack Developer</b><br />
  B.E. CSE (AI &amp; ML) at Chennai Institute of Technology, Chennai, India
</p>

<p align="center">
  I build keyboard-first Linux desktops, small and fast edge-AI models, and full-stack products.
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/ravindran-dev/ravindran-dev/main/assets/focus.svg" width="90%" alt="Linux and systems · Edge AI and ML · Full-stack · Open source (AWS s2n-tls contributor)" />
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=py,cpp,rust,go,ts,react,fastapi,pytorch,linux,arch,docker,aws&theme=dark" alt="Python, C++, Rust, Go, TypeScript, React, FastAPI, PyTorch, Linux, Arch, Docker, AWS" />
</p>

<p align="center">
  <a href="https://ravindran-dev.github.io"><img src="https://img.shields.io/badge/Portfolio-ravindran--dev.github.io-7C3AED?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio" /></a>
  <a href="https://github.com/ravindran-dev"><img src="https://img.shields.io/badge/GitHub-ravindran--dev-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://www.linkedin.com/in/ravindran-s-982702327"><img src="https://img.shields.io/badge/LinkedIn-Ravindran%20S-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <br />
  <a href="https://leetcode.com/u/ravindrans_dev/"><img src="https://img.shields.io/badge/LeetCode-ravindrans__dev-FFA116?style=for-the-badge&logo=leetcode&logoColor=111111" alt="LeetCode" /></a>
  <a href="https://stackoverflow.com/users/32134462/ravindran-s"><img src="https://img.shields.io/badge/Stack%20Overflow-Ravindran%20S-F58025?style=for-the-badge&logo=stackoverflow&logoColor=white" alt="Stack Overflow" /></a>
  <a href="mailto:ravindrans.dev@gmail.com"><img src="https://img.shields.io/badge/Email-ravindrans.dev%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

<p align="center">
  <sub>If this project helped you, a star on the repo means a lot.</sub>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/ravindran-dev/ravindran-dev/main/assets/footer.svg" width="100%" alt="" />
</p>

<!-- about-the-author:end -->
