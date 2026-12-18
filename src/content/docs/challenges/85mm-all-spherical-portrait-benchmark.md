---
title: 85 mm All-Spherical Portrait Lens 512-Seed Tolerance Study in OS Optics
description: Parallel Double-Gauss, Ernostar, and Sonnar optimization in OS Optics with real catalog glass and 512 unseen tolerance seeds benchmarked against Canon RF 85mm f/2.
section: challenges
publishedAt: 2026-12-19
ogImage: https://assets.os-optics.org/challenges/v1/85mm-canon-mtf-comparison.webp
sidebar:
  label: 85 mm All-Spherical Portrait
  order: 2
---

Optimizing a fast full-frame portrait lens solely for nominal on-paper MTF frequently yields fragile prescriptions whose corner contrast collapses once real fabrication errors enter the barrel. In this **OS Optics** (`os-optics`) case study, we designed an **all-spherical 85 mm full-frame portrait objective** (21.63 mm half image height, real commercial catalog glasses, **zero aspheric surfaces**) by branching three classic optical architectures in parallel and evaluating every candidate across **512 unseen holdout tolerance seeds**.

## Parallel Architecture Exploration: Double-Gauss vs. Ernostar vs. Sonnar

Using the stateless Python runtime in `os-optics`, three distinct starting topologies—a **Modified Double-Gauss**, a **Sonnar**, and an **Ernostar**—were explored concurrently with real catalog glass substitution rather than idealized continuous glass variables.

![Three all-spherical 85 mm full-frame portrait lens architectures explored in parallel in OS Optics: Modified Double-Gauss, Sonnar, and Ernostar](https://assets.os-optics.org/challenges/v1/85mm-explored-layouts.webp)

*Figure 1. Parallel exploration of Modified Double-Gauss, Sonnar, and Ernostar 85 mm all-spherical architectures in OS Optics.*

Under a common 512-seed Monte Carlo tolerance evaluation at 30 lp/mm with a single axial refocus compensator, the three families separated sharply in the lower 10th-percentile (P10) manufacturing tail:

| Architecture Branch | Nominal Behavior | 512-Seed Tolerance Tail (30 lp/mm P10) | Engineering Outcome |
| :--- | :--- | :--- | :--- |
| **Modified Double-Gauss** | Strong axial contrast | Center P10 `0.792`, corners collapsed to `0.070` | Too sensitive at outer field |
| **Ernostar** | Highest nominal center (`0.845`) | Weak center P10 (`0.636`) | Steep sensitivity penalty |
| **Sonnar (8 elements / 7 groups)** | Balanced across field | Best center + eye-zone balance (`0.788 / 0.601 / 0.511`) | Selected for tail re-optimization |

## Why the 8-Element Sonnar Beat 9- and 12-Element Branches

Rather than adding more elements to chase nominal center contrast, the surviving **8-element, 7-group Sonnar** architecture was re-optimized directly against tolerance-tail performance. Across 512 unseen holdout tolerance seeds (~2 m object distance, working f/2.554, polychromatic 486 / 588 / 656 nm at 1:2:1 weighting), the 8-element Sonnar outperformed both 9-element and 12-element competing branches on every field P10 metric.

![Final 8-element 7-group all-spherical 85 mm Sonnar optical cross-section using commercial catalog glass across 0 to 21.63 mm image height](https://assets.os-optics.org/challenges/v1/85mm-final-sonnar-layout.webp)

*Figure 2. Final 8-element, 7-group all-spherical Sonnar layout in commercial catalog glass across the 21.63 mm full-frame image circle.*

| Image Height (mm) | Final 512-Seed Holdout P10 MTF @ 30 lp/mm |
| ---: | ---: |
| 0.00 (Center) | **0.803** |
| 12.00 | **0.697** |
| 16.00 (Eye-zone) | **0.625** |
| 21.63 (Full-frame corner) | **0.458** |

![Monte Carlo tolerance MTF histograms across 512 unseen seeds for the 85 mm all-spherical Sonnar lens at center, mid-field, and corner image heights](https://assets.os-optics.org/challenges/v1/85mm-mtf-tolerance-histograms.webp)

*Figure 3. 512-seed holdout Monte Carlo MTF distributions confirming tight as-built yield across the full-frame field.*

## Polychromatic Diffraction MTF vs. Digitized Canon RF 85mm f/2

To ground the nominal and tolerance-hardened performance against a familiar commercial reference, OS Optics evaluated polychromatic diffraction MTF at 10 lp/mm and 30 lp/mm across the 21.63 mm full-frame image height alongside digitized official Canon RF 85mm f/2 wide-open MTF curves.

![Polychromatic diffraction MTF at 10 and 30 lp/mm comparing the OS Optics 85 mm all-spherical Sonnar candidate against digitized official Canon RF 85mm f/2 curves](https://assets.os-optics.org/challenges/v1/85mm-canon-mtf-comparison.webp)

*Figure 4. Polychromatic diffraction MTF (486 / 588 / 656 nm) at 10 and 30 lp/mm compared against digitized Canon RF 85mm f/2 curves.*

Even with zero aspheric surfaces and real catalog glass constraints, the tolerance-hardened all-spherical Sonnar holds above 0.92 at 10 lp/mm all the way to the 21.63 mm corner and sustains strong tangential/sagittal agreement across the frame at 30 lp/mm (center nominal MTF ~0.825).

## Key Takeaway for Agentic Optical Engineering

This study illustrates why stateless parallel branching in **OS Optics** changes the economics of lens design: when an engineer or coding agent can run three completely different topologies concurrently and evaluate 512 tolerance seeds per branch without GUI bottlenecks, simpler, more manufacturable all-spherical architectures often beat heavier designs that only look superior on nominal MTF sheets.
