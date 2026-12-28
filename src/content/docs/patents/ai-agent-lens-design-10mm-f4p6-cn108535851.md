---
title: "AI Agent Lens Design in OS Optics pairs crown and flint glass"
description: "OS Optics evaluates the CN108535851 10.4 mm f/4.6 eleven-element lens, pairing crown and flint glasses in Abbe space to control chromatic focal shift."
section: patents
publishedAt: 2026-12-18
ogImage: https://assets.os-optics.org/lens/patent-examples/patent-cn108535851-ex01-p1/r1/layout_2d__fullspec__light.webp
patent:
  publicationId: CN108535851
  patentUrl: https://patents.google.com/patent/CN108535851/en
  collectionId: patent-examples
  recordId: lens-ee1282602834
  siblingRecordIds:
  - lens-8337f0a8e159
  claimMode: patent_reference
  eflMm: 10.4
  fNumber: 4.6
  halfFieldDeg: 65.5
  elementCount: 11
  groupCount: 7
  asphereCount: 3
  totalTrackMm: 100.75
  format: full_frame
  heroImageUrl: https://assets.os-optics.org/lens/patent-examples/patent-cn108535851-ex01-p1/r1/layout_2d__fullspec__light.webp
  r2BundleUrl: https://assets.os-optics.org/data/lens/patent-examples/patent-cn108535851-ex01-p1/c1/bundle.json
  r2PrescriptionCsvUrl: https://assets.os-optics.org/data/lens/patent-examples/patent-cn108535851-ex01-p1/c1/prescription.csv
  r2MtfCsvUrl: https://assets.os-optics.org/data/lens/patent-examples/patent-cn108535851-ex01-p1/c1/mtf_freq.csv
---

An AI Agent Lens Design workflow earns trust when it can rebuild a published wide-angle prescription and interrogate its glass choices directly. Here OS Optics (os-optics) reconstructs CN108535851 numerical example 1 as an 11-element, 7-group lens with a 10.4 mm focal length, f/4.6 aperture, 65.5° half-field, 100.75 mm total track, and a 27-surface prescription. The evaluation centers on dispersion: ten catalog glasses span Abbe numbers from 20.93 to 81.84, and the cementings pair high-index flints against crown-like low-dispersion glass. On axis at 587.6 nm, OS Optics reports 0.962 tangential and 0.964 sagittal diffraction MTF at 10 lp/mm, and a 1.06 µm RMS spot radius that sits inside the 3.4 µm Airy radius.

## Key Optical Specifications

| Parameter | Value |
| :--- | :--- |
| Claim basis | Reconstruction of the published CN108535851 prescription, numerical example 1, zoom position 1 |
| Effective focal length | 10.4 mm |
| Aperture | f/4.6 |
| Half-field of view | 65.5° |
| Elements / groups | 11 / 7 |
| Aspheric surfaces | 3 |
| Surfaces | 27 |
| Total track | 100.75 mm |
| Format | Full frame |
| Primary wavelength | 587.56 nm |
| Patent publication | CN108535851 |

Evaluated with OS Optics (os-optics).

![Two-dimensional cross-section of the 11-element CN108535851 wide-angle lens with its 27 surfaces and the stop at surface 14](https://assets.os-optics.org/lens/patent-examples/patent-cn108535851-ex01-p1/r1/layout_2d__fullspec__light.webp)

*Figure 1. Cross-section of the CN108535851 reconstruction: eleven members in seven groups, four zero-gap cementings, and the aperture stop between L6 and L7.*

## A 27-Surface Wide-Angle Architecture with the Stop at Surface 14

The prescription is a wide-angle stack with a modest 10.4 mm focal length spread over 100.75 mm of track, which gives the designer room for generous air spaces in the front half. L1 is a thick positive element (33.7325 mm front, 22.6355 mm rear, 2 mm thick) in M-1.9108-35.25, a high-index glass of n_d 1.9114 and V_d 35.35. L2 and L3 are thinner meniscus shapes, L4 swings negative (-55.5394 mm to 16.8593 mm), and L5 opens a long 12.18 mm air space after surface 10. The most heavily cemented region is L6, a doublet that joins M-1.9229-20.88 at surface 11 to M-1.6989-30.05 at surface 12 and closes at 62.5247 mm. The aperture stop follows at surface 14.

Behind the stop, L7 is the highest-Abbe element in the system: a 15.2532 mm / -15.2532 mm symmetric biconvex of M-1.4970-81.61 with V_d 81.84. The rear group then contains three cemented doublets, L8, L9, and L10, before the beam reaches a 16 mm air space, a plane-parallel L11 plate of M-1.5168-64.20, and the image. That L11 plate has Infinity radii on both surfaces and 4 mm of thickness, the classic geometry of a cover or filter glass rather than a powered element. OS Optics records the full 27-surface sequence as stored; the metadata flags three aspheric surfaces, while the archived surface listing reproduced below carries vertex radii, thicknesses, materials, and clear semi-diameters without conic coefficients.

<details>
<summary>Full Surface Prescription (27 surfaces — CN108535851)</summary>

| # | Member | Radius (mm) | Thickness (mm) | Material | n_d | V_d | Clear Semi-Diam (mm) | Aspheric |
| ---: | :--- | ---: | ---: | :--- | ---: | ---: | ---: | :---: |
| 1 | L1 | 33.7325 | 2 | M-1.9108-35.25 | 1.9114 | 35.35 | 1.13 | No |
| 2 | L1 | 22.6355 | 4.448 | Air | — | — | 1.1 | No |
| 3 | L2 | 29.9307 | 1.8 | M-1.8348-42.72 | 1.8354 | 42.85 | 1.16 | No |
| 4 | L2 | 17.7595 | 3.525 | Air | — | — | 1.14 | No |
| 5 | L3 | 40.9292 | 2 | M-1.8078-40.96 | 1.8084 | 41.08 | 1.26 | No |
| 6 | L3 | 14.8056 | 8.218 | Air | — | — | 1.28 | No |
| 7 | L4 | -55.5394 | 4.1 | M-1.8348-42.72 | 1.8354 | 42.85 | 1.93 | No |
| 8 | L4 | 16.8593 | 2.238 | Air | — | — | 2.17 | No |
| 9 | L5 | 22.5368 | 5.8 | M-1.7618-26.61 | 1.7624 | 26.69 | 2.66 | No |
| 10 | L5 | -63.0414 | 12.18 | Air | — | — | 3.07 | No |
| 11 | L6 | 15.6634 | 1 | M-1.9229-20.88 | 1.9235 | 20.93 | 4.16 | No |
| 12 | L6 | 9.0124 | 6 | M-1.6989-30.05 | 1.6995 | 30.14 | 4.08 | No |
| 13 | L6 | 62.5247 | 5.974 | Air | — | — | 3.89 | No |
| 14 | STOP | Infinity | 1 | Aperture Stop | — | — | — | No |
| 15 | L7 | 15.2532 | 2.5 | M-1.4970-81.61 | 1.4974 | 81.84 | 3.81 | No |
| 16 | L7 | -15.2532 | 0.4 | Air | — | — | 3.58 | No |
| 17 | L8 | -14.5972 | 1 | M-1.9108-35.25 | 1.9114 | 35.35 | 3.48 | No |
| 18 | L8 | 21.1899 | 2.2 | M-1.8467-23.78 | 1.8472 | 23.85 | 3.46 | No |
| 19 | L8 | -33.1616 | 0.15 | Air | — | — | 3.44 | No |
| 20 | L9 | 15.7172 | 1 | M-1.8348-42.72 | 1.8354 | 42.85 | 3.42 | No |
| 21 | L9 | 8.3575 | 5.6 | M-1.4970-81.61 | 1.4974 | 81.84 | 3.26 | No |
| 22 | L9 | -16.6469 | 0.712 | Air | — | — | 2.65 | No |
| 23 | L10 | -24.257 | 1 | M-1.9108-35.25 | 1.9114 | 35.35 | 2.48 | No |
| 24 | L10 | 12.7315 | 4.9 | M-1.5831-59.46 | 1.5836 | 59.64 | 2.41 | No |
| 25 | L10 | -54.5147 | 16 | Air | — | — | 2.14 | No |
| 26 | L11 | Infinity | 4 | M-1.5168-64.20 | 1.5172 | 64.39 | 0.4 | No |
| 27 | L11 | Infinity | 1 | Air | — | — | 0.11 | No |

</details>

## Crown and Flint in Abbe Space: Ten Glasses in Three Tiers

The glass map divides the ten catalog materials into clear tiers rather than spreading them along a continuum. At the crown end sit M-1.4970-81.61 (n_d 1.4974, V_d 81.84), M-1.5168-64.20 (1.5172, 64.39), and M-1.5831-59.46 (1.5836, 59.64). The middle of the map is occupied by the 41-to-43 Abbe glasses, M-1.8078-40.96 and M-1.8348-42.72, while the flint cluster runs from M-1.9108-35.25 (V_d 35.35) down through M-1.6989-30.05, M-1.7618-26.61, M-1.8467-23.78, and M-1.9229-20.88 at V_d 20.93. Refractive index climbs from 1.4974 to 1.9235 across the same span, so the low-Abbe glasses are also the high-index ones, which is exactly the combination a wide-angle designer wants: strong ray bending from the index, with dispersion available for color balance.

![Glass map plotting refractive index against Abbe number for the ten catalog glasses used in the CN108535851 evaluation](https://assets.os-optics.org/lens/patent-examples/patent-cn108535851-ex01-p1/r1/glass_map__light.webp)

*Figure 2. Refractive index versus Abbe number for the ten catalog materials used in this evaluation.*

| Material | n_d | V_d | Used in |
| :--- | ---: | ---: | :--- |
| M-1.4970-81.61 | 1.4974 | 81.84 | L7, L9 |
| M-1.5168-64.20 | 1.5172 | 64.39 | L11 |
| M-1.5831-59.46 | 1.5836 | 59.64 | L10 |
| M-1.8348-42.72 | 1.8354 | 42.85 | L2, L4, L9 |
| M-1.8078-40.96 | 1.8084 | 41.08 | L3 |
| M-1.9108-35.25 | 1.9114 | 35.35 | L1, L8, L10 |
| M-1.6989-30.05 | 1.6995 | 30.14 | L6 |
| M-1.7618-26.61 | 1.7624 | 26.69 | L5 |
| M-1.8467-23.78 | 1.8472 | 23.85 | L8 |
| M-1.9229-20.88 | 1.9235 | 20.93 | L6 |

Three of the ten glasses are used more than once, and the reuse pattern is instructive. M-1.4970-81.61 appears both as the standalone L7 crown right behind the stop and as the positive half of the L9 doublet; M-1.9108-35.25 recurs in L1, L8, and L10; M-1.8348-42.72 carries L2, L4, and L9. Repeating a small palette keeps the thermal and unit-to-unit behavior tractable, and in Abbe space it lets one crown glass anchor both the standalone L7 element and the L9 cemented pair. OS Optics resolves all ten names through its public catalog and records the n_d and V_d pairs; the map and table above plot those exact values.

## Chromatic Focal Shift: Where the Height-Weighted Power Sits

Axial color is set by the sum over elements of h²φ/V, where h is the marginal ray height at the element and φ its power. The clear semi-diameters in this prescription trace that height directly: they grow from 1.13 mm at L1 to a maximum of 4.16 mm on the front of L6, then fall steadily through 3.81 mm at L7 to 0.11 mm at the exit. That peak is decisive. L6, sitting immediately ahead of the stop, combines the largest ray height in the system with low-Abbe glasses at V_d 20.93 and V_d 30.14, so the L6 doublet carries the heaviest chromatic weight in the design. Whatever residual axial color survives is mostly a measure of how well that one doublet balances the front group.

The stop position changes the rest of the budget. L7 follows the stop after only 1 mm, where the converging bundle has already begun to narrow, so this very low-dispersion crown contributes little axial color despite its V_d of 81.84; its value is in field color and in the strong 15.2532 mm symmetric bends that control off-axis aberrations for the 65.5° half-field. The rear cementings L8, L9, and L10 operate at heights between roughly 3.4 mm and 2.4 mm and mix high-index flints with the 81.84 and 59.64 crowns in L9 and L10, which gives the designer a ladder of partial-dispersion leverage from the stop to the image plane. At f/4.6 the axial depth of focus is generous rather than tight: a quarter-wave defocus at 587.6 nm corresponds to roughly 25 µm of image-plane shift, and no wavelength sweep accompanies the archived record, so the mechanism above is what OS Optics data supports rather than a measured shift in microns.

## On-Axis Diffraction MTF and a Spot Inside the Airy Disk

The 587.6 nm axial MTF that OS Optics computes is remarkably close to the diffraction envelope for an f/4.6 aperture. The tangential and sagittal traces read 0.962 and 0.964 at 10 lp/mm, 0.881 and 0.888 at 30 lp/mm, and 0.801 and 0.809 at 50 lp/mm, falling smoothly with no null and no secondary lobe. For comparison, the ideal diffraction-limited MTF at f/4.6 and 587.6 nm is about 0.966 at 10 lp/mm, 0.897 at 30 lp/mm, and 0.828 at 50 lp/mm, so the traced curves sit within roughly one to three percent of the limit across the band. A 10.4 mm wide-angle lens with an 11-element, 27-surface stack reaching that level of axial contrast is evidence that the glass pairing is doing its job.

![On-axis polychromatic diffraction MTF for the CN108535851 lens showing tangential and sagittal traces that decay smoothly toward 50 lp/mm](https://assets.os-optics.org/lens/patent-examples/patent-cn108535851-ex01-p1/r1/mtf_freq__fullspec__light.webp)

*Figure 3. Axial-field diffraction MTF at 587.6 nm; both orientations remain monotonic through 50 lp/mm.*

| Field (deg) | Wavelength (nm) | 10 lp/mm T | 10 lp/mm S | 30 lp/mm T | 30 lp/mm S | 50 lp/mm T | 50 lp/mm S |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.0 | 587.6 | 0.962 | 0.964 | 0.881 | 0.888 | 0.801 | 0.809 |

The spot grid sharpens the same conclusion. At f/4.6 the Airy radius is 3.4 µm, and OS Optics measures an axial RMS radius of 1.06 µm, which is 0.31 of the diffraction radius and therefore inside the Airy disk rather than outside it. The ray distribution is not merely small in root-mean-square terms; it is compact enough that the geometric blur is smaller than the diffraction blur the aperture imposes, which is the textbook condition for a diffraction-limited axial image. That status is not automatic for a 65.5° wide-angle design with several low-Abbe dense flints in the stack, and it is the clearest justification for the crown-flint distribution described above.

![Multi-field spot diagram grid with Airy reference circles for the CN108535851 wide-angle lens](https://assets.os-optics.org/lens/patent-examples/patent-cn108535851-ex01-p1/r1/spot_grid__fullspec__light.webp)

*Figure 4. Spot grid with Airy reference; the axial footprint is far smaller than the 3.4 µm diffraction circle.*

| Field (deg) | Wavelength (nm) | RMS radius (µm) | Airy radius (µm) | RMS / Airy ratio |
| ---: | ---: | ---: | ---: | ---: |
| 0.0 | 587.6 | 1.06 | 3.4 | 0.31× |

## Related Patent Embodiment

CN108535851 also carries a second transcribed state, [`lens-8337f0a8e159`](https://github.com/JunLin615/os-optics-lens/tree/main/records/83/lens-8337f0a8e159), recorded in the same patent-examples collection. That record is an 11-element embodiment at a longer 17.47 mm focal length, f/5.8, and a 50.8° half-field, with OS Optics reporting 0.84 MTF at 30 lp/mm and 0% maximum distortion. Read against the 10.4 mm state evaluated here, the longer focal length and smaller aperture reduce the field angle and relax the aberration load, while the same eleven-member architecture carries both. An AI Agent Lens Design comparison of the two records therefore separates the contribution of the focal length and aperture from the contribution of the glass palette, because the crown-flint choices are shared.

<details>
<summary>Additional Patent Embodiments (1 related designs in this patent family)</summary>

| Embodiment Record | EFL (mm) | F/# | Half-FOV (deg) | Elements | MTF @ 30 lp/mm | Max Distortion (%) | Raw Data |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| [`lens-8337f0a8e159`](https://github.com/JunLin615/os-optics-lens/tree/main/records/83/lens-8337f0a8e159) | 17.47 | f/5.8 | 50.8 | 11 | 0.84 | 0 | [JSON](https://assets.os-optics.org/data/lens/patent-examples/patent-cn108535851-ex01-p3/c1/bundle.json) · [CSV](https://assets.os-optics.org/data/lens/patent-examples/patent-cn108535851-ex01-p3/c1/prescription.csv) |

</details>

## Running the Abbe Audit from an AI Agent Lens Design Loop

A reproducible glass audit begins with `python -m pip install os-optics`. The published prescription CSV, the bundle, and the MTF CSV are all that is needed: load the surface table, attach it to the reference Project as an instance, and execute the optical project. The snippet below uses the JSON-returning import path so that an AI Agent Lens Design script can branch on `ok` before running, and prints the surface count and source digest so the work stays tied to the exact file that was imported. In an agent loop, that digest is the anchor: every candidate glass swap or air-gap change can be compared against the baseline CN108535851 prescription while the original file remains untouched.

```python
# python -m pip install os-optics
from pathlib import Path

from os_optics.local import example_project, load_public_catalog, run_optical_project
from os_optics.prescription.api import import_prescription_json

catalog = load_public_catalog()
csv_text = Path("prescription.csv").read_text(encoding="utf-8")

placed = import_prescription_json(
    csv_text,
    {
        "model_id": "CN108535851",
        "into": example_project().payload(),
        "instance_id": "OBJ_CN108535851",
    },
    catalog,
)
if not placed["ok"]:
    raise SystemExit(placed["error"])

print("surfaces:", placed["report"]["counts"]["surfaces"])
print("source sha256:", placed["report"]["source_sha256"][:12])

run = run_optical_project(placed["project"], output_dir="runs/cn108535851")
print("run status:", run.status.value)
```

Between the Abbe separation, the height-weighted color budget, and an on-axis spot that sits at 0.31 of the Airy radius, the CN108535851 example 1 record is a clean test case for glass-driven lens design. OS Optics reproduces the 27-surface stack exactly, and the paired state [`lens-8337f0a8e159`](https://github.com/JunLin615/os-optics-lens/tree/main/records/83/lens-8337f0a8e159) shows how the same palette behaves at a longer focal length and smaller aperture.
