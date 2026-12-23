# os-optics.org

Official English technical documentation and verifiable optical benchmark library for **OS Optics** (`os-optics`).

- **Live Site**: `https://os-optics.org`
- **Asset & Dataset CDN (Cloudflare R2)**: `https://assets.os-optics.org`
- **Core Engine**: [`JunLin615/os-optics`](https://github.com/JunLin615/os-optics)
- **Toolkit & Agent Skills**: [`JunLin615/os-optics-kit`](https://github.com/JunLin615/os-optics-kit)
- **Open Lens Library**: [`JunLin615/os-optics-lens`](https://github.com/JunLin615/os-optics-lens)

## Local Development

```bash
npm install
npm run dev
```

## Build & SEO/GEO Verification

```bash
npm run build
npm run verify:seo
```

The static build automatically emits:
- `dist/sitemap-index.xml` & `dist/sitemap-0.xml`
- `dist/llms.txt`
- `dist/patents/index.json`
- Per-page JSON-LD (`Organization`, `SoftwareApplication`, `TechArticle`, `Dataset`, `SoftwareSourceCode`, `BreadcrumbList`)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the automated checks, their budget and how the site is deployed.
