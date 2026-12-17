---
title: Verifiable Optical Lens Patent Benchmarks
description: Open-source Python reproductions of published optical lens patents with 2D layouts, diffraction MTF tables, full prescriptions, and raw JSON/CSV datasets.
section: patents
sidebar:
  label: Benchmark Index
  order: 1
---

The **OS Optics Patent Benchmark Library** provides reproducible, physics-verified simulations of public optical lens designs sourced from [`os-optics-lens`](https://github.com/JunLin615/os-optics-lens) and evaluated with `os-optics`.

## What Every Benchmark Page Includes

- **First-order optical specifications**: Effective focal length (EFL), F-number, half-field angle, total track length, element/group count, and asphere count.
- **2D optical cross-sections and aberration plots**: High-resolution light-theme diagrams served globally from `https://assets.os-optics.org/`.
- **Human- and AI-readable numeric tables**: Compact MTF, RMS spot, and distortion summaries directly under each figure, plus complete surface prescriptions inside native `<details>` blocks.
- **Patent-family clustering**: Multiple embodiments from the same patent family are consolidated onto a single canonical benchmark page with separate machine-readable datasets for each embodiment.
- **Direct raw dataset downloads**: CORS-enabled `bundle.json`, `prescription.csv`, and `mtf_freq.csv` files hosted on Cloudflare R2.

## Machine-Readable Catalog

AI agents and automated Python pipelines can query the live catalog of published patent benchmarks at:

- [`https://os-optics.org/patents/index.json`](/patents/index.json)
