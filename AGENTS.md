# AGENTS.md — os-optics.org Maintenance Contract

This repository holds the pure-static English documentation and verifiable optical benchmark site for **OS Optics** (`https://os-optics.org`), built with **Astro + Starlight** and deployed to **Cloudflare Workers Static Assets**.

## Core Rules for Any AI Agent Editing This Repo

1. **Zero Large Binaries in Git**:
   - Never commit lens plots, PNG/WebP benchmarks, or raw optical CSV/JSON datasets into this repository.
   - All optical images (light-theme `.webp`) and raw AI-readable datasets (`bundle.json`, `prescription.csv`, `mtf_freq.csv`) must live on **Cloudflare R2** at `https://assets.os-optics.org/`.
2. **English-Only & Brand Redlines**:
   - Strictly zero CJK characters anywhere in site content.
   - Never mention `[protected]`, a web-based designer (permanently discontinued with no plans to revive), personal emails, WeChat QR codes, or aggressive competitor bashing.
   - Never enable `editLink` pointing to `JunLin615/os-optics-org`; concentrate outbound GitHub links on `os-optics`, `os-optics-kit`, and `os-optics-lens`.
   - Standard install command: `python -m pip install os-optics`.
   - Keep AI coding agent & model mentions balanced by global developer familiarity (e.g., Claude Code, Cursor, OpenAI Codex, DeepSeek Harness, Gemini CLI, ChatGPT, MiniMax).
3. **One Patent Family = One Canonical Page**:
   - Never create thin near-duplicate pages for sibling embodiments (`ex01`, `ex02`, `ex03`) of the same patent family.
   - Consolidate sibling embodiments into native `<details>` tables on the canonical patent page and link each embodiment's independent R2 dataset.
4. **No Hidden Text (Anti-Cloaking)**:
   - Never use `display: none`, `opacity: 0`, or hidden DOM nodes to feed AI crawlers.
   - Use visible compact Markdown summary tables below plots, `<details><summary>` for full prescriptions, and frontmatter `patent:` fields to auto-generate JSON-LD (`Dataset` / `SoftwareSourceCode`) and `/patents/index.json`.
5. **Mandatory Verification Before Commit**:
   - Run `npm run build && npm run verify:seo` before committing.
   - Always sign commits with DCO (`git commit -s`).
   - What CI runs, its budget and when a merge deploys the site: [CI policy and budget](CONTRIBUTING.md#ci-policy-and-budget).
6. **Drip-Feed Publishing Policy**:
   - Do not bulk-merge hundreds of `/patents/` pages at once. Follow the phased velocity schedule tracked in the English Content Factory baseline.

## GitHub issues

Owner-authorized Developers may create, update, comment on, close and reopen GitHub issues
within their assignment without further approval. Never delete issues.

- For a full fix, prefer `Closes #123` in the PR description so the issue closes on merge
  into `main`. Developers may also close resolved issues directly, including earlier fixes.
- For partial work, use `Refs #123`, record what remains and keep the issue open.
  Reopen an issue if the problem persists or returns.
- Close duplicates with a link to the issue that tracks the work. Briefly explain why
  an obsolete issue no longer applies.
