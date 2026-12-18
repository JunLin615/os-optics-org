---
title: "AI Optical Design Evaluates a 135 mm f/2.8 Lens in OS Optics"
description: "An OS Optics reconstruction of CH479879: a 4-element 134.98 mm f/2.8 telephoto lens, its crown-flint Abbe glass split, and diffraction MTF behavior."
section: patents
publishedAt: 2026-12-18
ogImage: https://assets.os-optics.org/lens/patent-examples/patent-ch479879-ex01/r1/layout_2d__fullspec__light.webp
patent:
  publicationId: CH479879
  patentUrl: https://patents.google.com/patent/CH479879/en
  collectionId: patent-examples
  recordId: patent-ch479879-ex01
  siblingRecordIds: []
  claimMode: patent_reference
  eflMm: 134.98
  fNumber: 2.8
  halfFieldDeg: 10.0
  elementCount: 4
  groupCount: 4
  asphereCount: 0
  totalTrackMm: 129.42
  format: full_frame
  heroImageUrl: https://assets.os-optics.org/lens/patent-examples/patent-ch479879-ex01/r1/layout_2d__fullspec__light.webp
  r2BundleUrl: https://assets.os-optics.org/data/lens/patent-examples/patent-ch479879-ex01/c1/bundle.json
  r2PrescriptionCsvUrl: https://assets.os-optics.org/data/lens/patent-examples/patent-ch479879-ex01/c1/prescription.csv
  r2MtfCsvUrl: https://assets.os-optics.org/data/lens/patent-examples/patent-ch479879-ex01/c1/mtf_freq.csv
  githubRecordUrl: https://github.com/JunLin615/os-optics-lens/tree/main/collections/patent-examples/patent-ch479879-ex01
---

AI Optical Design works best when every lens prescription is verified directly by deterministic ray tracing and diffraction physics. For this Lens Design evaluation, OS Optics (`os-optics`) reconstructs the published CH479879 numerical example into a 4-element, 4-group 134.98 mm f/2.8 full-frame telephoto lens with a 10.0° half-field and a 129.42 mm total track. At 587.6 nm on axis, OS Optics measures 0.770 tangential and 0.776 sagittal diffraction MTF at 10 lp/mm. With four airspaced all-spherical elements and a 68.46 mm back focal clearance, this prescription offers a clean study of crown-flint dispersion pairing in Abbe space and how stop placement modulates axial color and spherical aberration.

## Key Optical Specifications

| Item | Value |
| --- | --- |
| Claim basis | Reconstruction of the published CH479879 prescription, numerical example 1 |
| Effective focal length | 134.98 mm |
| Aperture | f/2.8 |
| Half-field | 10.0° |
| Element / group count | 4 / 4 |
| Surface count | 9, all spherical |
| Total track | 129.42 mm |
| Stop location | After L3, before L4 |
| Format | Full frame |
| Primary wavelength | 587.56 nm |

Evaluated with OS Optics (os-optics).

![Two-dimensional cross-section of the reconstructed CH479879 lens, showing four elements, nine surfaces, the aperture stop, and the ray paths.](https://assets.os-optics.org/lens/patent-examples/patent-ch479879-ex01/r1/layout_2d__fullspec__light.webp)

*Figure 1. The four-element CH479879 layout, with the aperture stop between L3 and L4.*

## Four Elements, Nine Surfaces, One Stop

The surface table fixes what the layout can do. L1 is a weak positive meniscus (63 mm front, 639.9 mm rear, 5.99 mm thick). L2 is a stronger positive meniscus (46.47 mm front, 121.7 mm rear, 18.29 mm thick). L3 is a negative meniscus, its 360.05 mm front radius steepening to 30.58 mm. L4 is biconvex (179.96 mm and -259.34 mm) and only 4 mm thick. The sign convention gives two positive crowns, one negative flint, and one positive flint, with a net 134.98 mm focal length.

OS Optics keeps the nine surfaces and 129.42 mm track in one frame. The stop after L3, 12 mm before L4's first vertex, sets the aperture reference and gives L4 a small axial marginal-ray height; as a post-stop positive element, L4 can adjust back focal geometry without dominating the axial bundle.

<details>
<summary>Full Surface Prescription (9 surfaces — CH479879)</summary>

| # | Member | Radius (mm) | Thickness (mm) | Material | n_d | V_d | Clear Semi-Diam (mm) | Aspheric |
| ---: | :--- | ---: | ---: | :--- | ---: | ---: | ---: | :---: |
| 1 | L1 | 63 | 5.99 | M-1.5205-69.70 | 1.521 | 69.91 | 24.1 | No |
| 2 | L1 | 639.9 | 0.15 | Air | — | — | 23.32 | No |
| 3 | L2 | 46.47 | 18.29 | M-1.6204-60.30 | 1.6209 | 60.48 | 23.29 | No |
| 4 | L2 | 121.7 | 1.61 | Air | — | — | 17.75 | No |
| 5 | L3 | 360.05 | 10.4 | M-1.7215-29.20 | 1.722 | 29.29 | 17.1 | No |
| 6 | L3 | 30.58 | 8.52 | Air | — | — | 14.48 | No |
| 7 | STOP | Infinity | 12 | Aperture Stop | — | — | — | No |
| 8 | L4 | 179.96 | 4 | M-1.7283-28.40 | 1.7288 | 28.49 | 12.56 | No |
| 9 | L4 | -259.34 | 68.46 | Air | — | — | 12.23 | No |

</details>

## Crown and Flint Separate Cleanly in Abbe Space

Abbe number separates the materials into two clusters. L1 is n_d 1.521, V_d 69.91; L2 is n_d 1.6209, V_d 60.48. L3 is n_d 1.722, V_d 29.29; L4 is n_d 1.7288, V_d 28.49. Index rises toward the rear while Abbe number falls, placing the front pair on the crown side and the rear pair on the flint side.

![Glass map plotting refractive index against Abbe number for the four M-series materials used in the CH479879 lens.](https://assets.os-optics.org/lens/patent-examples/patent-ch479879-ex01/r1/glass_map__light.webp)

| Element | Material | n_d | V_d | Position in Abbe space |
| --- | --- | ---: | ---: | --- |
| L1 | M-1.5205-69.70 | 1.521 | 69.91 | High-Abbe crown |
| L2 | M-1.6204-60.30 | 1.6209 | 60.48 | High-Abbe crown |
| L3 | M-1.7215-29.20 | 1.722 | 29.29 | Low-Abbe flint |
| L4 | M-1.7283-28.40 | 1.7288 | 28.49 | Low-Abbe flint |

*Figure 2. The four catalog materials form two clearly separated dispersion groups.*

The useful quantity is the size of the gap, not a figure of merit. The pairwise Abbe separations run from 31.19 to 41.42 V-units:

| Pair | Abbe separation ΔV_d |
| --- | ---: |
| L2 to L3 | 31.19 |
| L2 to L4 | 31.99 |
| L1 to L3 | 40.62 |
| L1 to L4 | 41.42 |

A 31-to-41 V-unit gap gives the low-Abbe elements substantial dispersion leverage. The four elements are airspaced, not cemented, so correction is distributed across surfaces and gaps. OS Optics resolves the names through its public catalog and records n_d and V_d; the glass map plots that table. No partial dispersion is supplied, so an apochromatic condition cannot be established.

## Chromatic Focal Shift: Mechanism Before Measurement

Positive crowns and a negative flint oppose axial color: L1 and L2 contribute positive φ/V terms, while L3 contributes a negative term through its negative power and low Abbe number. L4 also has positive power, but as flint its φ/V term shares the crowns' sign, so the balance depends on L3 opposing all three positive elements. In the paraxial axial-color sum, each term is weighted by the square of the marginal ray height.

The stop placement matters. L4 begins 12 mm after the stop and is only 4 mm thick, so the axial marginal ray is still small through it. That reduces the height-weighted contribution of a positive flint element that would otherwise look counterproductive, while L4 can still affect field behavior and back focal geometry.

OS Optics samples this record at 587.6 nm, and no defocus-versus-wavelength series is provided. The mechanism is readable; the magnitude of chromatic focal shift is not. A quantitative claim would require a wavelength sweep, a refocus criterion, and the resulting focal positions.

## Diffraction MTF and Spherical Phase Reversal

![On-axis polychromatic modulation transfer function plot for the CH479879 lens, with tangential and sagittal curves through 50 lp/mm.](https://assets.os-optics.org/lens/patent-examples/patent-ch479879-ex01/r1/mtf_freq__fullspec__light.webp)

| Spatial frequency (lp/mm) | On-axis MTF, tangential | On-axis MTF, sagittal |
| ---: | ---: | ---: |
| 10 | 0.770 | 0.776 |
| 30 | 0.031 | 0.049 |
| 50 | 0.156 | 0.154 |

*Figure 3. Sampled on-axis MTF at 587.6 nm showing the first OTF zero near 30 lp/mm and secondary lobe recovery at 50 lp/mm.*

At 10 lp/mm, the 587.6 nm axial field reaches 0.770 tangential and 0.776 sagittal, a strong low-frequency response for a four-element all-spherical telephoto at f/2.8. Between 10 and 30 lp/mm, residual spherical aberration pulls the modulation transfer function down to 0.031 tangential and 0.049 sagittal, before the modulus rebounds to 0.156 and 0.154 at 50 lp/mm. Rather than indicating an error, this dip-and-rebound signature is classic aberration-induced OTF phase reversal (spurious resolution): once the defocused or spherically aberrated optical transfer function crosses zero, its negative contrast lobe appears as a positive secondary peak on the `|OTF|` MTF plot.

In an AI Optical Design workflow, OS Optics makes it straightforward to sweep back-focal defocus or slightly re-bend L2 and L3 to locate the best polychromatic focus plane where 30 lp/mm contrast rises cleanly above the first zero crossing.

## Axial Spot Size Relative to the Airy Disk

![Spot diagram grid with Airy reference for the reconstructed CH479879 lens, showing the sampled axial field.](https://assets.os-optics.org/lens/patent-examples/patent-ch479879-ex01/r1/spot_grid__fullspec__light.webp)

| Quantity | Value |
| --- | ---: |
| Field | 0.0° |
| Wavelength | 587.6 nm |
| RMS spot radius | 15.10 µm |
| Airy disk radius | 2.10 µm |
| RMS / Airy ratio | 7.2× |

*Figure 4. Axial spot grid at 587.6 nm comparing the ray footprint against the 2.10 µm diffraction Airy circle.*

OS Optics measures an axial RMS spot radius of 15.10 µm against a 2.10 µm Airy disk reference—roughly 7.2× the diffraction limit. That broad marginal-ray envelope directly explains the OTF zero crossing around 30 lp/mm: with only four airspaced spherical elements at 135 mm f/2.8, balancing higher-order spherical aberration across the full 48 mm entrance pupil requires either stopping down slightly or refining the air gaps and crown-flint radii around the stop.

## Reproducible Evaluation with os-optics

An AI Optical Design loop earns its place when it makes this audit repeatable rather than replacing judgment. The prescription can be imported, attached to a runnable reference project, and executed with a short script. The import report identifies the model and source hash; the run reports a status. Neither is a fresh measurement of the archived MTF or spot data.

```bash
python -m pip install os-optics
```

```python
from pathlib import Path

from os_optics.local import example_project, load_public_catalog, run_optical_project
from os_optics.prescription.api import import_prescription_json

catalog = load_public_catalog()
csv_text = Path("prescription.csv").read_text(encoding="utf-8")

imported = import_prescription_json(csv_text, {"model_id": "CH479879"}, catalog)
if not imported["ok"]:
    raise SystemExit(imported["error"])
print("import", imported["model_id"], imported["report"]["source_sha256"][:12])

harness = example_project().payload()
placed = import_prescription_json(
    csv_text,
    {
        "model_id": "CH479879",
        "into": harness,
        "instance_id": "OBJ_CH479879",
        "pose": {
            "position_mm": [160.0, 0.0, 0.0],
            "quaternion_wxyz": [0.5, 0.5, 0.5, 0.5],
        },
    },
    catalog,
)
if not placed["ok"]:
    raise SystemExit(placed["error"])

run = run_optical_project(placed["project"], output_dir="run-ch479879")
print("run", run.status.value)
```

The run status confirms deterministic execution of the imported compound model, and the SHA-256 digest ties every downstream optimization step back to the exact published CH479879 surface prescription in `os-optics-lens`.