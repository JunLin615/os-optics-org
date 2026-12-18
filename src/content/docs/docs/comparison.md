---
title: OS Optics vs. Zemax, CODE V, Optiland, and RayOptics
description: An objective engineering comparison of OS Optics against Zemax OpticStudio, CODE V, Optiland, and RayOptics across physics scope, licensing, and agent workflows.
section: docs
publishedAt: 2026-12-19
sidebar:
  label: Tool Comparison
  order: 4
---

Choosing an optical design tool depends on whether your team prioritizes legacy industrial CAD ecosystems, PyTorch-differentiable sequential optimization, lightweight paraxial teaching scripts, or stateless Python and AI-agent parallelism across both imaging lenses and 3D free-space benches. This guide compares **OS Optics** (`os-optics`, MIT) objectively against four widely used optical design platforms.

## Side-by-Side Technical Overview

| Capability | OS Optics (`os-optics`) | Zemax OpticStudio | Synopsys CODE V | Optiland | RayOptics |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **License & Cost** | **MIT Open-Source** (free) | Commercial (per-seat / floating) | Commercial (enterprise) | Open-Source (MIT) | Open-Source (BSD-3) |
| **Operating Systems** | Windows, Linux, macOS | Windows (native) | Windows / Linux | Windows, Linux, macOS | Windows, Linux, macOS |
| **Core Runtime** | Pure Python (`numpy`, `scipy`, `pydantic`, `shapely`) | Proprietary C++ GUI + ZOS-API | Proprietary GUI + macro language | Python (`numpy` / PyTorch backend) | Python (`numpy`, `scipy`, `matplotlib`) |
| **Imaging Lens Prescriptions** | Multi-element, aspheres, freeforms, catalog glass, diffraction MTF/PSF, tolerances | Industry standard (decades of optimization & tolerancing) | Industry standard (gold standard for complex sequential optimization) | Strong sequential imaging + gradient-based PyTorch optimization | Sequential layout, paraxial analysis, aberration charts |
| **3D Non-Sequential & Quantum Benches** | **Native** (186+ entity 3D benches, Gaussian beams, polarization, interference, ghosts, cavities, SLM) | Non-Sequential Mode (NSC) | Limited compared to dedicated NSC tools | Primarily sequential imaging | Sequential focus |
| **Stateless Parallel / Agent Swarms** | **Native** (no GUI, no seat lock, canonical JSON schemas, `EvaluationSession`) | Constrained by license seats & COM/API overhead | Constrained by enterprise license tokens | Good Python scriptability | Good Python scriptability |
| **Offline Component & Material Catalogs** | 1,244 materials, 3,273 parts, 707 coatings (public offline sync) | Extensive vendor catalogs | Extensive vendor catalogs | Standard glass catalogs | Standard glass catalogs |
| **Prescription Import / Export** | Import `.zmx`, `.seq`, `.len`; export `.zmx`, `.seq`, CSV, JSON (`0.17.0`) | Native `.zmx` / `.zos` | Native `.seq` / `.len` | `.zmx` import support | `.seq` / `.len` / `.zmx` import |

## When Each Tool Is the Right Fit

### When Zemax OpticStudio or CODE V Remains Essential
For established manufacturing pipelines with decades of internal macro libraries, specialized stray-light CAD workflows, or optical fabrication houses that require signed vendor project files, Zemax OpticStudio and CODE V remain deeply entrenched industry workhorses. **OS Optics does not ask teams to throw away existing prescriptions**: you can import `.zmx` and `.seq` designs into `os-optics` for parallel Python or AI-agent exploration and export coaxial designs back out via `os-optics project export-prescription`.

### When Optiland Shines
**Optiland** is an excellent open-source Python optical design library with a strong focus on differentiable sequential lens design powered by PyTorch automatic differentiation. If your primary research goal is end-to-end neural-optics co-design or gradient backpropagation through sequential lens surfaces on a GPU, Optiland is purpose-built for that workflow.

### When RayOptics Shines
**RayOptics** is a mature, clean Python environment well suited for interactive Jupyter-based sequential lens sketching, paraxial layout education, and classical aberration visualization.

### Where OS Optics (`os-optics`) Is Distinct
OS Optics targets four engineering gaps simultaneously:

1. **One engine for imaging lenses and 3D free-space / quantum optics**: Model a 14-element full-frame wide-angle lens and a 186-entity 1.96 m cold-atom optical table inside the exact same Python runtime.
2. **Zero seat locks for parallel agent swarms**: Spin up dozens of local workers driven by Claude Code, Cursor, OpenAI Codex, DeepSeek Harness, or Gemini CLI without license contention.
3. **Explicit physical validity reporting**: Separate nominal model outputs from strict bounds and out-of-scope regimes so automated workflows never mistake an extrapolated approximation for a qualified design.
4. **Open scientific interop**: Connect lightweight core ray tracing directly to SciPy, Optuna, SALib, LightPipes, prysm, POPPY, QuTiP, ARC, Perceval, Piquasso, Meep, and grcwa.
