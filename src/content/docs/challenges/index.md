---
title: Optical Design Challenges and Engineering Case Studies in OS Optics
description: Worked optical engineering case studies demonstrating OS Optics on 512-seed tolerance-optimized portrait lenses and 14-element full-frame wide-angle designs.
section: challenges
publishedAt: 2026-12-19
sidebar:
  label: Overview
  order: 1
---

Every case study in this section walks through a complete optical engineering problem executed in **OS Optics** (`os-optics`)—including architectural trade-offs, commercial glass selection, polychromatic diffraction MTF, and Monte Carlo manufacturing tolerance verification.

## Featured Case Studies

1. **[Galaxy18: Long-Horizon Autonomous Optical Design in OS Optics](/challenges/galaxy18-autonomous-optical-design/)** (<a href="/challenges/galaxy18-autonomous-optical-design-zh/" lang="zh-Hans">中文原版</a>)  
   Full technical report tracing a nearly 3-hour unattended run of OS Optics Agent (DeepSeek V4.1 Flash, 915 model steps, 9 FAREMA sessions) designing an 18 mm-class full-frame Milky Way lens—cutting 587 nm corner RMS by ~70% while retaining 100% of on-axis geometric throughput, complete with open ray-trace records and reproducible analysis scripts.
2. **[85 mm All-Spherical Portrait Lens: 512-Seed Tolerance Optimization in OS Optics](/challenges/85mm-all-spherical-portrait-benchmark/)**  
   Parallel exploration of Modified Double-Gauss, Ernostar, and Sonnar architectures using real catalog glasses with zero aspheric surfaces, verified across 512 unseen holdout tolerance seeds and benchmarked against digitized Canon RF 85mm f/2 diffraction MTF curves.
3. **[18 mm f/2 Full-Frame Ultra-Wide Lens and 128-Trial Tolerance Closure in OS Optics](/challenges/18mm-f2-full-frame-wide-angle-tolerance/)**  
   A 14-element, 12-group full-frame retrofocus wide-angle lens covering a 49.6° half-field of view, verified through 128-trial Monte Carlo MTF tolerancing at 40 lp/mm and optomechanical barrel envelope checks.
