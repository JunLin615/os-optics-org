---
title: "Windsurf and OS Optics probe 50.01mm f/2.0 aberration balance"
description: "OS Optics rebuilds the CH346706 50.01 mm f/2.0 four-element patent lens and weighs spherical, coma and astigmatism balance across field zones."
section: patents
publishedAt: 2026-12-18
ogImage: https://assets.os-optics.org/lens/patent-examples/patent-ch346706-ex01/r1/layout_2d__fullspec__light.webp
patent:
  publicationId: CH346706
  patentUrl: https://patents.google.com/patent/CH346706/en
  collectionId: patent-examples
  recordId: lens-e83c907e2441
  siblingRecordIds:
  - lens-fb0f3db451ac
  claimMode: patent_reference
  eflMm: 50.01
  fNumber: 2.0
  halfFieldDeg: 22.5
  elementCount: 4
  groupCount: 2
  asphereCount: 0
  totalTrackMm: 67.3
  format: full_frame
  heroImageUrl: https://assets.os-optics.org/lens/patent-examples/patent-ch346706-ex01/r1/layout_2d__fullspec__light.webp
  r2BundleUrl: https://assets.os-optics.org/data/lens/patent-examples/patent-ch346706-ex01/c1/bundle.json
  r2PrescriptionCsvUrl: https://assets.os-optics.org/data/lens/patent-examples/patent-ch346706-ex01/c1/prescription.csv
  r2MtfCsvUrl: https://assets.os-optics.org/data/lens/patent-examples/patent-ch346706-ex01/c1/mtf_freq.csv
---

Using Windsurf as the working environment, this Optical Design study reconstructs the published CH346706 four-element camera lens prescription and examines how it balances spherical aberration, coma, and astigmatism. OS Optics (`os-optics`) evaluates the prescription as a 50.01 mm, f/2.0 full-frame lens spanning a 22.5° half-field across four all-spherical elements in two groups. At 587.6 nm on axis, OS Optics reports 0.748 tangential and 0.767 sagittal diffraction MTF at 10 lp/mm, alongside a 15.91 µm axial RMS spot radius against a 1.57 µm Airy disk reference.

## Key Optical Specifications

| Parameter | Value |
| :--- | :--- |
| Effective focal length | 50.01 mm |
| F-number | f/2.0 |
| Half field of view | 22.5° |
| Elements / groups | 4 / 2 |
| Aspheric surfaces | 0 |
| Optical surfaces | 11 |
| Total track | 67.3 mm |
| Image format | full frame |
| Primary wavelength | 587.56 nm |
| Patent publication | CH346706 |

Evaluated with OS Optics (os-optics).

![Two-dimensional cross-section of the CH346706 four-element 50 mm f/2.0 lens showing all eleven surfaces and the central stop](https://assets.os-optics.org/lens/patent-examples/patent-ch346706-ex01/r1/layout_2d__fullspec__light.webp)

*Figure 1. All-spherical cross-section of the CH346706 prescription, with the stop drawn between the second and third lens members.*

## Prescription Architecture and Stop Placement

CH346706 example 1 spreads four lens members across eleven surfaces, and the OS Optics surface table makes the architecture legible at a glance. L1 is a positive meniscus, with a 27.42 mm front radius and a 78.13 mm rear radius, that carries most of the front power. Behind it the L2 member runs from surface 3 to surface 5 and contains a zero-gap material junction at surfaces 3-4, where a high-Abbe glass meets a lower-index glass without an air space. The aperture stop sits at surface 6, immediately after L2, and separates the front half of the train from the rear. The L3 member (surfaces 7-9) carries a second zero-gap junction at surfaces 7-8, and L4 closes the sequence with a weak, nearly plano front radius of 1179.69 mm and a -38.62 mm rear surface. Total track is 67.3 mm, short for a 50 mm focal length, and that compactness follows directly from crowding two cemented junctions close to the stop.

<details>
<summary>Full Surface Prescription (11 surfaces — CH346706)</summary>

| # | Member | Radius (mm) | Thickness (mm) | Material | n_d | V_d | Clear Semi-Diam (mm) | Aspheric |
| ---: | :--- | ---: | ---: | :--- | ---: | ---: | ---: | :---: |
| 1 | L1 | 27.42 | 3.35 | M-1.6700-47.20 | 1.6705 | 47.34 | 12.5 | No |
| 2 | L1 | 78.13 | 0.64 | Air | — | — | 11.89 | No |
| 3 | L2 | 19.84 | 4.47 | M-1.6935-53.50 | 1.694 | 53.66 | 11.76 | No |
| 4 | L2 | 84.16 | 1.76 | M-1.6645-35.90 | 1.665 | 36.01 | 10.14 | No |
| 5 | L2 | 12.95 | 6.07 | Air | — | — | 9.49 | No |
| 6 | STOP | Infinity | 4.54 | Aperture Stop | — | — | — | No |
| 7 | L3 | -15.1 | 1.59 | M-1.6398-34.60 | 1.6403 | 34.71 | 8.17 | No |
| 8 | L3 | 45.09 | 5.94 | M-1.6584-50.80 | 1.6589 | 50.95 | 8.39 | No |
| 9 | L3 | -20.94 | 0.11 | Air | — | — | 9.17 | No |
| 10 | L4 | 1179.69 | 2.63 | M-1.7447-44.70 | 1.7452 | 44.83 | 9.17 | No |
| 11 | L4 | -38.62 | 36.2 | Air | — | — | 9.05 | No |

</details>

## How Bending, Cementing, and the Stop Split the Aberrations

At f/2 the on-axis error budget is dominated by spherical aberration, and this prescription attacks it in two places. The steep front radius on L2 (19.84 mm) and the strong negative front on L3 (-15.1 mm) are the two high-angle surfaces where marginal rays bend hardest; their curvature and the spacing between them decide how third- and fifth-order spherical terms add or cancel. Bending L1 and L4, the outer singlets, provides the fine adjustment, because those elements sit far from the stop and therefore change spherical aberration with comparatively little leverage on coma. A designer working in Windsurf can turn those bending variables and watch the axial spot respond while the off-axis behavior stays comparatively still.

The two zero-gap junctions do more than conserve length. At surfaces 3-4 the pairing runs from a high-Abbe glass (V_d 53.66) into a low-Abbe glass (V_d 36.01); at surfaces 7-8 the order reverses, a low-Abbe glass (V_d 34.71) against a high-Abbe glass (V_d 50.95). That mirrored arrangement is an achromatizing choice: each junction lets the partial dispersions of the two glasses offset so that axial color stays bounded, while each element still contributes the spherical correction its curvature was bent to supply, and reversing the glass order front-to-rear helps keep lateral color and the coma contributions from the two junction pairs from compounding.

Stop placement is the third lever, and the one that governs the field. A stop just behind L2 sits close to the middle of the train, the classic position for balancing coma and astigmatism between the front and rear halves: a ray bundle crossing the stop sees roughly matched bending on either side, so the transverse coma from the front junction pair opposes that of the rear pair instead of accumulating, and the astigmatic separation grows more evenly with field angle. Shift the stop forward or back and that cancellation tilts, trading axial quality against field quality. That trade is precisely what an engineer explores in Windsurf when the axial spot already looks acceptable but the corner of the frame does not.

## Diffraction MTF and Aberration-Driven Phase Reversal

The polychromatic diffraction MTF that OS Optics computes on axis highlights the classic trade-off of a fast, compact, four-element all-spherical lens at f/2.0. At 10 lp/mm, contrast stays solid at 0.748 tangential and 0.767 sagittal. By 30 lp/mm, strong residual spherical aberration drives the optical transfer function through its first zero crossing (0.007 tangential and 0.052 sagittal), followed by a secondary lobe rebound to 0.197 tangential and 0.186 sagittal at 50 lp/mm. In physical optics, this non-monotonic bounce is textbook spurious resolution caused by OTF phase reversal when the axial wavefront error exceeds several waves at wide open aperture.

![Polychromatic diffraction MTF versus spatial frequency for the axial field of the CH346706 lens](https://assets.os-optics.org/lens/patent-examples/patent-ch346706-ex01/r1/mtf_freq__fullspec__light.webp)

*Figure 2. Axial-field diffraction MTF; the tangential and sagittal traces are sampled at 10, 30, and 50 lp/mm.*

| Field (deg) | Wavelength (nm) | 10 lp/mm T | 10 lp/mm S | 30 lp/mm T | 30 lp/mm S | 50 lp/mm T | 50 lp/mm S |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.0 | 587.6 | 0.748 | 0.767 | 0.007 | 0.052 | 0.197 | 0.186 |

## Axial Spot Size vs. the Airy Diffraction Limit

Spot metrics confirm the same wavefront picture. At f/2.0 and 587.6 nm, the diffraction-limited Airy disk radius is 1.57 µm, while OS Optics measures an axial RMS spot radius of 15.91 µm—roughly ten times the Airy scale. Because the prescription has zero aspheric surfaces and compresses four elements into a 67.3 mm total track with a 36.2 mm back focal clearance, marginal rays from the steep inner meniscus faces focus slightly short of the paraxial plane, creating the broad spherical halo behind the 30 lp/mm MTF dip.

Inside a Windsurf session, this gives an optical engineer an immediate optimization lever: stepping down one stop, introducing a small defocus shift toward the circle of least confusion, or adding a single weak conic constant on L2's steep front face lets OS Optics quickly quantify how much axial contrast can be recovered without disturbing the outer-field balance.

![Multi-field spot diagram grid with Airy reference circles for the CH346706 lens](https://assets.os-optics.org/lens/patent-examples/patent-ch346706-ex01/r1/spot_grid__fullspec__light.webp)

*Figure 3. Spot grid with Airy reference; each cell shows the ray footprint for one field point.*

| Field (deg) | Wavelength (nm) | RMS radius (µm) | Airy radius (µm) | RMS / Airy ratio |
| ---: | ---: | ---: | ---: | ---: |
| 0.0 | 587.6 | 15.91 | 1.57 | 10.1× |

## Glass Map and Dispersion Choices

The glass map exposes the dispersion strategy behind the two cemented junctions. OS Optics records six distinct glasses in the catalog used for this evaluation, spanning V_d from 34.71 to 53.66 at indices between roughly 1.640 and 1.745. Pairing a low-dispersion, crown-like glass with a higher-dispersion, flint-like glass at each junction is the textbook achromatizing move: the two elements' partial dispersions offset so that axial color stays controlled while each junction still contributes the spherical correction its curvature was chosen for. The map below places every glass by index and Abbe number so the pairings can be read directly.

![Glass map plotting refractive index against Abbe number for the six catalog glasses used in the CH346706 evaluation](https://assets.os-optics.org/lens/patent-examples/patent-ch346706-ex01/r1/glass_map__light.webp)

*Figure 4. Refractive index versus Abbe number for the six catalog glasses actually used in the evaluation.*

| Material | n_d | V_d |
| :--- | ---: | ---: |
| M-1.6398-34.60 | 1.6403 | 34.71 |
| M-1.6584-50.80 | 1.6589 | 50.95 |
| M-1.6645-35.90 | 1.665 | 36.01 |
| M-1.6700-47.20 | 1.6705 | 47.34 |
| M-1.6935-53.50 | 1.694 | 53.66 |
| M-1.7447-44.70 | 1.7452 | 44.83 |

## Reproducing the Evaluation in Windsurf with os-optics

Because the record, the prescription CSV, and the MTF CSV are all published, the whole evaluation is reproducible inside a Windsurf session with the os-optics package. Install it with `python -m pip install os-optics`, import the downloaded surface table as a native optical model, merge that model into the installed reference Project, and run the engine locally. Printing the imported surface count, the bundle's recorded EFL, and the run status keeps the check anchored to real files and a real execution rather than to a screenshot.

```python
# Install once per environment:
# python -m pip install os-optics
import json
from pathlib import Path

from os_optics.local import example_project, load_public_catalog, run_optical_project
from os_optics.prescription import import_prescription, merge_into_project

# Read the published CH346706 surface table and copy its catalog glasses.
imported = import_prescription(
    Path("prescription.csv").read_bytes(),
    model_id="CH346706",
    catalog=load_public_catalog,
)
project = merge_into_project(example_project(), imported, instance_id="CH346706")
run = run_optical_project(project, output_dir="ch346706_run")

bundle = json.loads(Path("bundle.json").read_text(encoding="utf-8"))
print("surfaces:", imported.report["counts"]["surfaces"])
print("EFL (mm):", bundle["specs"]["efl_mm"])   # 50.01
print("run status:", run.status)
```

## Related Patent Embodiment

The CH346706 patent family includes a second transcription ([`lens-fb0f3db451ac`](https://github.com/JunLin615/os-optics-lens/tree/main/records/fb/lens-fb0f3db451ac)) in the open `os-optics-lens` corpus at 50.04 mm and f/2.0, reporting 0.102 on-axis MTF at 30 lp/mm. Both prescriptions share the same compact four-element geometry and can be inspected side by side via their downloadable datasets below.

<details>
<summary>Additional Patent Embodiments (1 related designs in this patent family)</summary>

| Embodiment Record | EFL (mm) | F/# | Half-FOV (deg) | Elements | MTF @ 30 lp/mm | Max Distortion (%) | Raw Data |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| [`lens-fb0f3db451ac`](https://github.com/JunLin615/os-optics-lens/tree/main/records/fb/lens-fb0f3db451ac) | 50.04 | f/2 | — | 4 | 0.102 | 0 | [JSON](https://assets.os-optics.org/data/lens/lens-designs/lens-designs-ch346706-example01p/c1/bundle.json) · [CSV](https://assets.os-optics.org/data/lens/lens-designs/lens-designs-ch346706-example01p/c1/prescription.csv) |

</details>
