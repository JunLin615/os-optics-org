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

## 3. Import and Trace a Singlet in Python

In an empty working directory, run this script after the catalog sync. It writes a sequential prescription with two spherical surfaces and a 4 mm N-BK7 element. It then saves the imported native Project as `singlet.json` and traces that same Project. If the catalog cannot resolve the glass, the import stops.

```python
import json
from pathlib import Path
from os_optics.local import run_optical_project
from os_optics.prescription import read_prescription_project

path = Path("singlet.zmx")
path.write_text("""MODE SEQ
UNIT MM
ENPD 10
WAVM 1 0.55 1
SURF 0
  DISZ INFINITY
SURF 1
  STOP
  CURV 0.01
  DISZ 4
  GLAS N-BK7
  DIAM 5
SURF 2
  CURV -0.01
  DISZ 98
  DIAM 5
SURF 3
  DISZ 0
""", encoding="utf-8")
project = read_prescription_project(path, unknown_glass="refuse")
Path("singlet.json").write_text(json.dumps(project.payload()), encoding="utf-8")
run = run_optical_project(project)
print(run.local_validation.simulation.outcome.execution, run.status, len(run.result.observations[0].arrivals))
```

Check the execution outcome and the arrival count separately from the diagnostic status. In this example the trace completed with one arrival and an `UNKNOWN` diagnostic. A completed calculation alone does not establish that a design meets a performance target.

## 4. Export the Singlet Prescription

Use the explicit surfaces from section 3. The beam expander in section 2 uses catalog products. Exporting that `project.json` returns `PRODUCT_UNSUPPORTED` (exit 65) and writes no prescription.

```bash
os-optics project export-prescription singlet.json --format zmx --out lens.zmx
os-optics project export-prescription singlet.json --format seq --out lens.seq
os-optics project export-prescription singlet.json --format csv --out lens.csv
```

Read each command’s fidelity report before using the file. All three exports here returned `DEGRADED`. Review each reported difference, even when a file was written. A `REFUSED` report means the requested export could not be produced.

## 5. Self-Describing Schemas and Ecosystem Interop

To inspect all supported physical models, CLI commands, and external scientific library handoff contracts directly from your terminal:

```bash
os-optics capabilities
os-optics schema project
os-optics interop list
```

Through `os-optics interop`, you can pass optical states cleanly to **SciPy / Optuna / SALib** (optimization and global sensitivity), **LightPipes / prysm / POPPY** (scalar diffraction), **Perceval / Piquasso / QuTiP / ARC** (quantum photonics and cold atoms), and **grcwa / meent** (metasurfaces).
