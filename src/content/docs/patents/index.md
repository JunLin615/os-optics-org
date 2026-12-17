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
- **2D optical cross-sections and aberration plots**: High-resolution optical diagrams for rapid visual inspection.
- **Structured numeric summaries & full prescriptions**: Compact MTF, RMS spot, and distortion tables directly below each figure, paired with expandable full surface prescription tables.
- **Multi-embodiment patent families**: Related embodiments from the same patent family are organized together, each with its own downloadable numerical dataset.
- **Direct raw dataset downloads**: Open `bundle.json`, `prescription.csv`, and `mtf_freq.csv` files ready for Python scripts, notebooks, and automated agents.

## Machine-Readable Catalog

AI agents and automated Python pipelines can query the live catalog of published patent benchmarks at:

- [`https://os-optics.org/patents/index.json`](/patents/index.json)
