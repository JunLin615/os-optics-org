---
title: OS Optics Documentation & Quickstart
description: Install OS Optics in Python, run sequential lens and 3D free-space optical simulations, and connect AI coding agents such as DeepSeek Harness and Claude Code.
section: docs
sidebar:
  label: Overview & Quickstart
  order: 1
---

**OS Optics** (`os-optics`) is an MIT-licensed, pure-Python optical design and physical simulation engine built to unify two traditionally separate domains in one stateless runtime:

1. **Multi-element imaging lens design** — spherical, aspheric, and freeform prescriptions, commercial glass catalogs, diffraction MTF, PSF, ray fans, distortion, relative illumination, and Monte Carlo tolerance analysis.
2. **3D free-space and quantum optical benches** — non-sequential ray tracing, Gaussian beam propagation, polarization, interference, ghost analysis, and cavities scaling to 160+ optical entities.

## Installation

Install the core MIT engine from PyPI:

```bash
python -m pip install os-optics
```

To include high-level plotting, reporting utilities, reference scripts, and AI Agent Skills:

```bash
python -m pip install os-optics os-optics-kit
```

## Designed for Parallelism & AI Agents

Because `os-optics` is pure Python, stateless, and free of commercial GUI seat locks, engineering teams and autonomous agents can spawn dozens of concurrent workers to explore optical topologies, glass substitutions, and tolerance budgets.

OS Optics provides native workflows and Agent Skills for **DeepSeek Harness**, Claude Code, Codex, Cursor, WorkBuddy, and ChatGPT.

## Ecosystem Repositories

- **Core Engine**: [`JunLin615/os-optics`](https://github.com/JunLin615/os-optics)
- **Toolkit, Examples & Agent Skills**: [`JunLin615/os-optics-kit`](https://github.com/JunLin615/os-optics-kit)
- **Open Lens Prescription Library**: [`JunLin615/os-optics-lens`](https://github.com/JunLin615/os-optics-lens)
- **Community Discussions**: [`GitHub Discussions`](https://github.com/JunLin615/os-optics/discussions)
