---
title: Quickstart and Python Optical Design Workflow in OS Optics
description: Install os-optics 0.17.0 from PyPI, sync the offline optical catalog, run a 3D beam expander in 30 seconds, and export .zmx or .seq lens prescriptions.
section: docs
publishedAt: 2026-12-19
sidebar:
  label: Quickstart & Python CLI
  order: 2
---

You can install **OS Optics** (`os-optics` 0.17.0), synchronize the public offline catalog of 1,244 optical materials and 3,273 real components, and run your first deterministic 3D ray trace on Windows, Linux, or macOS in under a minute—with no GPU, compiler, or online account required.

## 1. Install and Sync the Offline Catalog

```bash
python -m pip install os-optics
os-optics catalog sync
```

Once synchronized, the material dispersion tables, coating curves, and mechanical/optical part records live locally on disk so subsequent runs operate completely offline.

## 2. Run a Built-In 3D Optical Project

Generate a reference beam expander project, execute the full trace, and open the local interactive 3D viewer:

```bash
os-optics project example --kind beam_expander > project.json
os-optics project run project.json --out-dir run
os-optics view run
```

Every run produces canonical JSON results along with deterministic SHA-256 hashes of the input prescription, engine schema (`1.13.0`), and numerical configuration (`1.7.0`). You can verify whether saved outputs remain current with `os-optics results freshness` and `os-optics project verify`.

## 3. Fast Repeated Evaluations in Python

When sweeping lens radii, air gaps, or glass choices in Python, `EvaluationSession` and `ParametricSession` (introduced in `0.16.0`) keep compiled optical elements and catalog lookups in memory across iterations. On selective refractive evaluations, session reuse avoids repeated disk I/O and speeds up candidate loops by roughly 8–15×.

```python
from pathlib import Path
from os_optics.local import example_project, load_public_catalog, run_optical_project
from os_optics.prescription.api import import_prescription_json

catalog = load_public_catalog()
csv_text = Path("prescription.csv").read_text(encoding="utf-8")

imported = import_prescription_json(csv_text, {"model_id": "OBJECTIVE"}, catalog)
if not imported["ok"]:
    raise RuntimeError(imported["error"])

run = run_optical_project(example_project(), output_dir="out_run")
print("Run status:", run.status.value)
```

## 4. Export Prescriptions to `.zmx`, `.seq`, CSV, or JSON

As of **OS Optics 0.17.0**, coaxial optical systems can be exported directly back to standard sequential formats with an explicit per-feature fidelity report (`EXACT`, `DEGRADED`, or `REFUSED`) and automated read-back check:

```bash
# Export to Zemax .zmx subset
os-optics project export-prescription project.json --format zemax-zmx/1 --out lens.zmx

# Export to CODE V .seq subset
os-optics project export-prescription project.json --format codev-seq/1 --out lens.seq

# Export to canonical CSV surface table
os-optics project export-prescription project.json --format csv-surface-table/1 --out lens.csv
```

## 5. Self-Describing Schemas and Ecosystem Interop

To inspect all supported physical models, CLI commands, and external scientific library handoff contracts directly from your terminal:

```bash
os-optics capabilities
os-optics schema
os-optics interop list
```

Through `os-optics interop`, you can pass optical states cleanly to **SciPy / Optuna / SALib** (optimization and global sensitivity), **LightPipes / prysm / POPPY** (scalar diffraction), **Perceval / Piquasso / QuTiP / ARC** (quantum photonics and cold atoms), and **grcwa / meent** (metasurfaces).
