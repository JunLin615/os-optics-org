---
title: "MCP Optical Design checks a 180.05 mm f/2.8 MTF in OS Optics"
description: "OS Optics rebuilds the DE1268404 180.05 mm f/2.8 four-element patent lens and reads diffraction MTF drop-off and OTF phase reversal in MCP Optical Design."
section: patents
publishedAt: 2026-12-18
ogImage: https://assets.os-optics.org/lens/patent-examples/patent-de1268404-ex02/r1/layout_2d__fullspec__light.webp
patent:
  publicationId: DE1268404
  patentUrl: https://patents.google.com/patent/DE1268404/en
  collectionId: patent-examples
  recordId: patent-de1268404-ex02
  siblingRecordIds: []
  claimMode: patent_reference
  eflMm: 180.05
  fNumber: 2.8
  halfFieldDeg: 7.0
  elementCount: 4
  groupCount: 4
  asphereCount: 0
  totalTrackMm: 174.91
  format: full_frame
  heroImageUrl: https://assets.os-optics.org/lens/patent-examples/patent-de1268404-ex02/r1/layout_2d__fullspec__light.webp
  r2BundleUrl: https://assets.os-optics.org/data/lens/patent-examples/patent-de1268404-ex02/c1/bundle.json
  r2PrescriptionCsvUrl: https://assets.os-optics.org/data/lens/patent-examples/patent-de1268404-ex02/c1/prescription.csv
  r2MtfCsvUrl: https://assets.os-optics.org/data/lens/patent-examples/patent-de1268404-ex02/c1/mtf_freq.csv
  githubRecordUrl: https://github.com/JunLin615/os-optics-lens/tree/main/collections/patent-examples/patent-de1268404-ex02
---

MCP Optical Design turns a reconstruction of the published DE1268404 prescription into a 180.05 mm, f/2.8 full-frame lens and asks what its diffraction MTF says about the wavefront. OS Optics (`os-optics`) evaluates the design across a 7.0° half-field with four airspaced all-spherical elements in four groups, nine surfaces, and a 174.91 mm total track. On the axis at 587.6 nm, OS Optics reports 0.861 tangential and 0.867 sagittal diffraction MTF at 10 lp/mm, easing to 0.476 and 0.489 at 30 lp/mm, with a 12.58 µm RMS spot radius against a 2.09 µm Airy disk.

## Key Optical Specifications

| Parameter | Value |
| :--- | :--- |
| Claim basis | Reconstruction of the published DE1268404 prescription, numerical example 2 |
| Effective focal length | 180.05 mm |
| F-number | f/2.8 |
| Half field of view | 7.0° |
| Elements / groups | 4 / 4 |
| Aspheric surfaces | 0 |
| Optical surfaces | 9 |
| Total track | 174.91 mm |
| Back focal clearance | 74.27 mm |
| Image format | full frame |
| Primary wavelength | 587.56 nm |
| Patent publication | DE1268404 |

Evaluated with OS Optics (os-optics).

![Two-dimensional cross-section of the DE1268404 four-element 180 mm f/2.8 lens, showing the two front crown menisci, the flint third element, the aperture stop, and the rear flint element](https://assets.os-optics.org/lens/patent-examples/patent-de1268404-ex02/r1/layout_2d__fullspec__light.webp)

*Figure 1. All-spherical cross-section of the DE1268404 prescription, with the aperture stop drawn between L3 and L4.*

## Four Airspaced Elements and a Mid-Rear Stop

The nine-surface table lays out a clean four-group geometry. L1 is a thick positive meniscus, 15.732 mm of crown glass between a 76.014 mm front radius and a very long 2658.366 mm rear radius. L2 follows after a mere 0.054 mm air space as a second positive meniscus, 60.381 mm front and 127.611 mm rear, cut 10.872 mm thick in the same crown glass. L3 is a plano-convex flint element, its flat Infinity front surface and steep 40.9392 mm rear surface cut 5.814 mm deep, and it is followed by a 22.1 mm air space before the stop. The stop itself carries a 26.23 mm axial setting, and L4 closes the train as a weak rear flint meniscus running from 344.448 mm to -170.1828 mm, 4.932 mm thick, with 74.268 mm of back focus to the image plane.

<details>
<summary>Full Surface Prescription (9 surfaces — DE1268404)</summary>

| # | Member | Radius (mm) | Thickness (mm) | Material | n_d | V_d | Clear Semi-Diam (mm) | Aspheric |
| ---: | :--- | ---: | ---: | :--- | ---: | ---: | ---: | :---: |
| 1 | L1 | 76.014 | 15.732 | M-1.6204-60.29 | 1.6209 | 60.47 | 32.15 | No |
| 2 | L1 | 2658.366 | 0.054 | Air | — | — | 29.6 | No |
| 3 | L2 | 60.381 | 10.872 | M-1.6204-60.29 | 1.6209 | 60.47 | 29.59 | No |
| 4 | L2 | 127.611 | 14.904 | Air | — | — | 25.84 | No |
| 5 | L3 | Infinity | 5.814 | M-1.7847-26.10 | 1.7853 | 26.18 | 19.37 | No |
| 6 | L3 | 40.9392 | 22.1 | Air | — | — | 17.95 | No |
| 7 | STOP | Infinity | 26.23 | Aperture Stop | — | — | — | No |
| 8 | L4 | 344.448 | 4.932 | M-1.7552-27.53 | 1.7557 | 27.61 | 13.62 | No |
| 9 | L4 | -170.1828 | 74.268 | Air | — | — | 13.28 | No |

</details>

The stop is the organizing fact of this layout. Placed behind L3 rather than at the center of the lens, it lets the three front elements act as a positive objective that converges the beam before the stop, and leaves L4 alone as the rear group with a comparatively small axial marginal height because the chief ray is already low there. OS Optics shows the effect in the clear semi-diameters: the entrance surface clears 32.15 mm while L4 clears only 13.62 mm, a 2.4-to-1 taper that tells you how much of the pupil the front group has to absorb. The 14.904 mm and 22.1 mm air gaps ahead of the stop are the free variables that shape the aberrations, because each one changes the marginal-ray height at the surfaces behind it.

## Diffraction MTF and the Aberration That Pulls It Down

![Polychromatic diffraction MTF versus spatial frequency for the axial field of the DE1268404 lens, with tangential and sagittal traces through 50 lp/mm](https://assets.os-optics.org/lens/patent-examples/patent-de1268404-ex02/r1/mtf_freq__fullspec__light.webp)

*Figure 2. Axial-field diffraction MTF of the DE1268404 prescription, sampled at 10, 30, and 50 lp/mm.*

| Field (deg) | Wavelength (nm) | 10 lp/mm T | 10 lp/mm S | 30 lp/mm T | 30 lp/mm S | 50 lp/mm T | 50 lp/mm S |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.0 | 587.6 | 0.861 | 0.867 | 0.476 | 0.489 | 0.274 | 0.284 |

Diffraction sets a high ceiling at f/2.8. With a 587.6 nm primary wavelength the incoherent cutoff sits near 608 lp/mm, so a diffraction-limited lens would still hold roughly 0.98 MTF at 10 lp/mm and close to 0.9 at 50 lp/mm. The numbers OS Optics actually reports—0.861 and 0.867 at 10 lp/mm, 0.476 and 0.489 at 30 lp/mm, 0.274 and 0.284 at 50 lp/mm—sit far below that ceiling and fall much faster than a diffraction curve, which means the wavefront carries real aberration rather than being limited by the aperture. The gap is the thing worth reading: at 30 lp/mm the lens is losing about half the contrast the diffraction limit would allow, and the near-equal tangential and sagittal values say the loss is largely on-axis spherical and spherochromatic error rather than astigmatism.

The shape of that fall matters more than any single point. A monotonic drop toward zero is what you see when the optical transfer function is heading for its first zero crossing, and the modulus that OS Optics plots is the magnitude of a complex quantity. If the residual spherical error, or a shifted plane of focus, steepens the wavefront enough, the OTF passes through zero, its sign flips through 180°, and the magnitude reappears at higher frequency as a secondary lobe. That dip-and-rebound on an MTF plot is OTF phase reversal, the textbook source of spurious resolution, and it is a genuine optical effect rather than a measurement fault. On this record the axial trace is still positive at 50 lp/mm, so the first zero lies beyond the sampled band, but the steep slope warns that a slightly more aberrated plane would push the zero into view.

That is why focus plane is a first-class design variable here. The patent-nominal image plane need not coincide with the plane that maximizes high-frequency contrast; shifting focus a few tens of microns trades on-axis sharpness against the field zones, and it moves the first zero of the OTF either closer to or farther from the sampled band. OS Optics lets an engineer sweep that defocus and watch the 30 lp/mm and 50 lp/mm values respond without re-deriving anything. Toward the field edge, coma, astigmatism, and the Petzval curvature of four airspaced elements press the MTF down faster than at the center, so the center-to-edge story is one of field-dependent aberration stacking on top of the axial residual. The sampled record here is the axial field at 587.6 nm, and the 0.0% distortion sample at the axis confirms that the geometric mapping stays clean where it is measured.

## Spot Envelope and the Wavefront Behind the MTF

![Multi-field spot diagram grid with Airy reference for the DE1268404 lens, one cell per sampled field point](https://assets.os-optics.org/lens/patent-examples/patent-de1268404-ex02/r1/spot_grid__fullspec__light.webp)

*Figure 3. Spot grid with Airy reference; each cell shows the ray footprint for one field point.*

| Field (deg) | Wavelength (nm) | RMS radius (µm) | Airy radius (µm) | RMS / Airy ratio |
| ---: | ---: | ---: | ---: | ---: |
| 0.0 | 587.6 | 12.58 | 2.09 | 6.0× |

The spot diagram explains where the MTF deficit comes from. At f/2.8 and 587.6 nm the diffraction-limited Airy radius is 2.09 µm, while OS Optics measures an axial RMS spot radius of 12.58 µm—six times the Airy scale. That wide envelope is the spatial signature of the same wavefront error that pulls the MTF below the diffraction ceiling, and it is consistent with an all-spherical f/2.8 design whose front menisci must carry a large marginal-ray bend. In an MCP Optical Design loop the useful move is to read the spot and MTF together: a spot that broadens mainly on one side points to coma or a decentered stop, while a symmetric halo like this one points to spherical aberration and suggests re-bending L1 and L2, or allowing a small defocus, as the fastest way to recover contrast.

## Glass Map: Crown Front, Flint Rear

![Glass map plotting refractive index against Abbe number for the three M-series materials used in the DE1268404 lens](https://assets.os-optics.org/lens/patent-examples/patent-de1268404-ex02/r1/glass_map__light.webp)

*Figure 4. Refractive index versus Abbe number for the three catalog glasses actually used in the DE1268404 evaluation.*

| Element | Material | n_d | V_d |
| :--- | :--- | ---: | ---: |
| L1 | M-1.6204-60.29 | 1.6209 | 60.47 |
| L2 | M-1.6204-60.29 | 1.6209 | 60.47 |
| L3 | M-1.7847-26.10 | 1.7853 | 26.18 |
| L4 | M-1.7552-27.53 | 1.7557 | 27.61 |

The glass choice tracks the power split. Both front menisci, L1 and L2, use the same crown glass at n_d 1.6209 and V_d 60.47, which keeps the converging front group low in dispersion where most of the positive optical power sits. The two rear elements swing hard to flint: L3 at n_d 1.7853 and V_d 26.18, L4 at n_d 1.7557 and V_d 27.61. That crown-front, flint-rear arrangement gives the design a wide Abbe separation—34.29 units between the crown pair and L3—so the rear flint elements can offset the axial color generated by the front crown group while also supplying the negative power needed to correct spherical aberration. OS Optics resolves each melt through its public catalog and records the exact index and Abbe number, so the dispersion split behind the MTF drop is on the record and can be varied deliberately when the balance is tuned.

## Reproducing the DE1268404 Evaluation in MCP Optical Design with os-optics

Because the record, the prescription CSV, and the MTF CSV are published, the whole evaluation is reproducible in an MCP Optical Design session with the os-optics package. Install it with `python -m pip install os-optics`, import the downloaded surface table as a native optical model, merge it into the installed reference project, and run the engine locally. Printing the surface count, the recorded focal length, and the run status keeps every MTF or defocus experiment tied to real files and a real execution.

```python
# Install once per environment:
# python -m pip install os-optics
import json
from pathlib import Path

from os_optics.local import example_project, load_public_catalog, run_optical_project
from os_optics.prescription import import_prescription, merge_into_project

# Load the published DE1268404 surface table and copy its catalog glasses.
imported = import_prescription(
    Path("prescription.csv").read_bytes(),
    model_id="DE1268404",
    catalog=load_public_catalog,
)
project = merge_into_project(example_project(), imported, instance_id="DE1268404")
run = run_optical_project(project, output_dir="de1268404_run")

bundle = json.loads(Path("bundle.json").read_text(encoding="utf-8"))
print("surfaces:", imported.report["counts"]["surfaces"])   # 9
print("EFL (mm):", bundle["specs"]["efl_mm"])               # 180.05
print("run status:", run.status)
```

The script confirms that the archived record reduces to nine surfaces and a 180.05 mm focal length, and the run status anchors every later optimization step to the exact published DE1268404 surface table in the open os-optics-lens corpus. From that point the defocus sweep and the re-bending study that the MTF analysis calls for become repeatable experiments instead of one-off estimates.
