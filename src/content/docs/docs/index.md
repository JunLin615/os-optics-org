---
title: OS Optics Documentation and Architecture Overview
description: MIT-licensed Python optical design engine (v0.17.0) unifying multi-element imaging lenses, 3D free-space quantum benches, and parallel AI agent workflows.
section: docs
publishedAt: 2026-12-19
sidebar:
  label: Overview
  order: 1
---

**OS Optics** (`os-optics`, current PyPI release **0.17.0**, MIT license) is a pure-Python, local-first optical design and physical simulation engine. It brings sequential imaging lens design and non-sequential 3D free-space optical benches into a single stateless runtime with no desktop GUI seat locks.

## Core Capabilities at a Glance

- **Unified optical physics**: Sequential and non-sequential 3D ray tracing across planes, spheres, conics, even aspheres, cylinders, axicons, Zernike and XY-polynomial freeforms, GRIN rods, prisms, wedges, lens arrays, and spatial light modulators (LCOS phase modulators and DMDs).
- **Real offline catalogs**: Synced once locally from the public distribution—**1,244 optical material models** (Sellmeier, Herzberger, infrared bands, spectral bulk loss, thermo-optic dn/dT), **3,273 selectable optical components**, and **707 coatings**.
- **Imaging and wave metrics**: Polychromatic diffraction and geometric PSF/MTF, encircled energy, spot diagrams, ray aberration fans, field curvature, distortion, relative illumination, astigmatic Gaussian q-parameter beams, Jones/Stokes polarization, two-beam interference, 4-bounce interface ghosts, and linear cavities.
- **Commercial format interoperability**: Import `.zmx`, `.seq`, and `.len` prescriptions and export coaxial designs back to Zemax `.zmx`, CODE V `.seq`, CSV, or JSON with explicit per-feature `EXACT` / `DEGRADED` / `REFUSED` read-back reports.
- **Stateless parallelism for engineers and AI agents**: Minimal dependencies (`numpy`, `scipy`, `pydantic`, `shapely`), in-memory `EvaluationSession` and `ParametricSession` caching, canonical JSON schemas, and SHA-256 run hashes.

## Install from PyPI

```bash
python -m pip install os-optics
```

## Documentation Map

- **[Quickstart & Python Workflow](/docs/quickstart/)** — Sync the offline catalog, run your first 3D optical project, evaluate prescriptions in Python, and export `.zmx` / `.seq` files.
- **[AI Coding Agents & Parallel Workflows](/docs/ai-agents/)** — Connect Claude Code, Cursor, OpenAI Codex, DeepSeek Harness, Gemini CLI, or ChatGPT to run parallel optical exploration loops.
- **[OS Optics vs. Zemax, CODE V, Optiland, and RayOptics](/docs/comparison/)** — An objective engineering comparison covering physics scope, licensing, parallelism, and format interop.
