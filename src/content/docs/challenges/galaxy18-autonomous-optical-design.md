---
title: "Galaxy18: Long-Horizon Autonomous Optical Design in OS Optics"
description: "Case study of OS Optics Agent (DeepSeek V4.1 Flash, 915 steps, 9 FAREMA sessions) autonomously designing an 18 mm full-frame astro lens with 70% lower corner RMS."
section: challenges
pageLang: en
publishedAt: 2026-12-26
ogImage: https://assets.os-optics.org/reports/galaxy18-v3.2/figures/en/fig1-optics.webp
codeRepoUrl: https://github.com/JunLin615/os-optics-agent
alternates:
  - lang: en
    href: https://os-optics.org/challenges/galaxy18-autonomous-optical-design/
  - lang: zh-Hans
    href: https://os-optics.org/challenges/galaxy18-autonomous-optical-design-zh/
  - lang: x-default
    href: https://os-optics.org/challenges/galaxy18-autonomous-optical-design/
sidebar:
  label: "Galaxy18 Autonomous Astro Lens"
  order: 4
---

**Long-Horizon Autonomous Decision-Making and Sustained Engineering in AI Optical Design: A Case Study with OS Optics Agent**  
*OS Optics Technical Report · Galaxy18 · December 2026*

<nav class="report-links not-content" aria-label="Report resources">
  <a href="https://github.com/JunLin615/os-optics" target="_blank" rel="noopener">Code <span class="rl-meta">os-optics</span> ↗</a>
  <a href="https://github.com/JunLin615/os-optics-agent" target="_blank" rel="noopener">Agent <span class="rl-meta">os-optics-agent</span> ↗</a>
  <a href="#appendix-open-data-and-methods">Open Data &amp; Repro <span class="rl-meta">derive.py</span> ↓</a>
  <a href="/challenges/galaxy18-autonomous-optical-design-zh/" lang="zh-Hans">中文原版</a>
</nav>

## Abstract

In open-ended AI optical design, an agent must translate user intent into computable targets. Whenever the solver strategy changes, metrics that worked earlier can silently omit new physical trade-offs. Using a full-frame Milky Way astrophotography lens as a case study, this report examines how an optical design agent recognizes that blind spot and revises its engineering choices over a long-horizon run.

Running unattended for nearly three hours on a general-purpose model (**DeepSeek V4.1 Flash**), **OS Optics Agent** completed **915 model steps** across **9 FAREMA sessions**. The delivered 18 mm-class lens measures **94.6 mm** in length with an estimated manual-focus mass of **349 g**. Relative to its reference prescription, the delivered design preserves 100% of on-axis geometric throughput while reducing the 587 nm corner RMS spot radius by approximately **70%**.

We temporally aligned all 110 design-tree nodes, ray-trace outputs, and multi-session FAREMA logs. When surface-curvature optimization reached diminishing returns, the agent inspected beam footprints across rear lens surfaces and pivoted to internal aperture placement to suppress corner coma tails. At that stage, shrinking an aperture tightens the spot while simultaneously cutting light throughput. Under its corner spot-size ceiling, the agent chose the higher-throughput aperture rather than the smallest spot: compared with the tightest-spot candidate at the same surface, the selected stop retains **13.1% more corner rays**. Ray-by-ray pairing confirms that opening one step wider adds 13 rays that land exclusively in the coma tail, contributing **zero additional rays** inside the 20 µm star core around the chief-ray intercept.

Independent optical reviews uncovered contradictions in earlier specifications, prompting the lead session to apply its newly discovered aperture method back to an earlier, paused focal-length branch. Together, these traces demonstrate how specialized physics solvers and versioned engineering histories enable a general-purpose model to correct its own judgment during sustained autonomous design.

**Keywords**: AI Optical Design, Optical Design Agent, Long-Horizon Autonomous Decision-Making, Sustained Engineering, FAREMA, DeepSeek V4.1 Flash, OS Optics

---

## 1. Introduction

When photographing the Milky Way, a faint star in the corner of a full-frame sensor must be both bright enough to register and compact enough to stay point-like. An optical solver can return an exact spot radius, yet judging whether a lens satisfies both goals requires knowing how much light actually reaches the image plane.

> *English translation of the sole user prompt:*  
> "I want to design an 18 mm lens for a full-frame mirrorless camera to hike up a mountain and photograph the Milky Way. First search online to see how large and heavy similar lenses are, then design one for me. Ideally it should be shorter than a smartphone, lighter than a 500 mL bottle of water, capture more faint stars, and keep stars in the four corners free of little tails. Show me progress along the way."

<blockquote lang="zh-Hans">
<p><em>Original Chinese user prompt (verbatim):</em><br />
我想给全画幅微单做支 18mm 镜头，背上山拍银河。先上网看看同类镜头有多大、多重，再帮我设计一支。最好比手机短、比一瓶 500 毫升的水轻，能多拍到些暗星，四角的星星也别拖小尾巴。边做边给我看效果。</p>
</blockquote>

That single message was the only user input during the entire Galaxy18 run. Consider what happens if a designer inserts an internal aperture stop to block rays that form comatic tails: the spot shrinks, yet tightening the aperture further begins clipping rays that would have landed near the star core. Because RMS spot radius aggregates only rays that survive to the sensor, **once a designer can alter which rays reach the image plane, spot size alone cannot identify the best lens for faint-star astrophotography.**

This tension is central to open-ended engineering design. The user states photographic intent; the agent must both formalize numerical targets and choose the physical mechanisms used to reach them. A merit metric that faithfully tracks progress during curvature optimization can suddenly cover only half of what matters once clear apertures become decision variables.

Recent studies have explored agents across distinct stages of optical design. [OPTIAGENT](https://arxiv.org/abs/2602.23761) incorporates optical domain knowledge and physical feasibility into model training. [LensCopilot](https://doi.org/10.1117/12.3093653) converts natural-language requirements into staged optimization plans. [LensDesigner](https://arxiv.org/abs/2609.30450) combines lens retrieval, simulation feedback, and cross-task experience accumulation.

In experimental optics, [Lopez et al.](https://arxiv.org/html/2609.32918v1#S3.SS4) studied an agent's ability to choose where to observe: when the end-of-line camera in a four-mirror cavity loses the beam, the model moves the camera upstream to locate the beam before deciding which mirror to adjust. Lens design presents a complementary challenge: the solver continuously returns precise numbers, yet critical engineering differences are invisible to the current scalar summary.

This case study asks: **when the solution strategy shifts mid-task, how does an optical design agent identify physical costs missed by its existing metrics and revise its choices accordingly?** Answering this question requires tracing a single design run end to end—early specifications constrain later solutions, while newly discovered methods can overturn the assumptions that originally ruled out earlier branches.

We therefore aligned every Galaxy18 session transcript, tool invocation, and 110 versioned design nodes. Both review submissions passed the exact same 15 spot-size checks, yet the second submission recovered all on-axis throughput lost in the first. Starting from that contrast, we trace which observations the agent added, which engineering judgments shifted under independent review, and how those revisions shaped the delivered lens (Figure 1).

![Delivered Galaxy18 18.726 mm f/1.85 optical cross-section, corner star spot comparison against reference, multi-field polychromatic RMS grid, and radial encircled energy curves evaluated in OS Optics](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/en/fig1-optics.webp)

*Figure 1: Optical layout and imaging performance of the delivered Galaxy18 lens. (a) Cross-section exported from OS Optics. (b) Reference and delivered corner star spots plotted on an identical scale. (c) RMS spot radii across five field heights and three wavelengths compared against delivery limits. (d) Cumulative radial distribution of rays reaching the image plane; EE95 denotes the radius centered on each spot's centroid enclosing 95% of arriving rays. Corner comparisons use 587 nm with 384 rays launched per bundle.*

---

## 2. Task Setup and System Architecture

### 2.1 Design Task and Computational Stack

On December 24, 2026, we launched [OS Optics Agent](https://github.com/JunLin615/os-optics-agent) in a clean workspace with autonomous design and unattended execution enabled. Every session ran on the general-purpose reasoning model **DeepSeek V4.1 Flash 1214** (reasoning tier: High). Using a lightweight Flash model for planning and decisions delegates lens retrieval, deterministic physics evaluation, and version tracking to specialized open-source tools.

Over the next **2 hours, 57 minutes, and 36 seconds**, the system organized market research, ray tracing, mechanical budgeting, and independent optical reviews with zero follow-up prompts from the user.

The lead agent translated the photographic brief into numerical engineering constraints: "shorter than a smartphone" became barrel length ≤ 145 mm, and "lighter than a 500 mL bottle of water" became total mass ≤ 500 g. To capture faint stars, it targeted a fast aperture near f/1.8. To control corner coma tails, it sampled five field heights along the full-frame half-diagonal across three wavelengths, preserving per-ray image-plane coordinates.

[OS Optics Lens](https://github.com/JunLin615/os-optics-lens) retrieved candidate starting prescriptions matching focal length, aperture, and sensor format. The lead agent selected a [nominal 18 mm retrofocus mirrorless prescription](https://opensci-optics.com/en/lenses/yutong-18mm-f2-mirrorless/) containing glass types, radii, spacings, and clear apertures. [OS Optics](https://github.com/JunLin615/os-optics) traced rays through the prescription to compute effective focal length, spot metrics, and surface-by-surface ray intercepts, while [OS Optics Kit](https://github.com/JunLin615/os-optics-kit) persisted every design revision and simulation artifact in a versioned design tree.

The retrieved starting prescription had an effective focal length (EFL) of **18.726 mm**. The lead agent retained that native scale while also creating a uniformly scaled **18.000 mm** branch. The interplay between these two focal-length branches persisted until final delivery.

### 2.2 FAREMA Task Delegation and Independent Review

[FAREMA](https://github.com/JunLin615/os-optics-agent/issues/12) is the multi-agent architecture through which OS Optics Agent coordinates task decomposition, engineering records, and independent verification. In this run, the lead session owned user intent and architectural decisions while delegating specialist work to dedicated sessions. Mechanical sizing required methodological continuity, so the lead agent resumed the same sizing session whenever the optical revision changed. Optical review required independent judgment, so each of the two review rounds started in a fresh session—auditing the designated node first, then reading team history only afterward.

Around 44 minutes into the run, the first multivariable optimization was underway. While monitoring solver progress, the lead agent also inspected the geometry of an alternative 15.5 mm 10-element wide-angle lens. Simultaneously, the sizing-and-mass session delegated glass density lookups and commercial competitor research across two child sessions, with the competitor session fanning out into three vendor groups covering Panasonic, Sony, Sigma, Samyang, Zeiss, and Viltrox.

Across the nine sessions, up to seven operated concurrently. In total, the run executed **915 model steps** and **1,163 tool calls** (329 steps and 381 calls in the lead session). Kit recorded **110 design-tree nodes**, comprising 107 simulation runs, two parameter studies, and one delivery snapshot. A single model step can issue multiple tool calls, and a single call can submit multiple design candidates. Figure 2 aligns session timelines, design-node metrics, context growth, and search yield across the full run.

![Timeline of nine FAREMA sessions, corner RMS across 110 design nodes vs unified limits, context input size for lead and reviewer sessions, and yield across seven optimization sweeps](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/en/fig2-process.webp)

*Figure 2: Autonomous workflow timeline and key decision points. (a) Four-level delegation hierarchy and 11 work turns; the mechanical sizing session worked across three resumed turns (green dashed spans show intervals). (b) Dots mark nodes with corner RMS readings while bottom ticks show all 110 nodes; stacked bars compare pass counts across 24 full 15-check evaluations under contemporary vs. final delivery limits. (c) Per-request token input across lead and review sessions alongside lead steps writing Python scripts. (d) Feasible candidate counts and corner RMS improvement across seven optimization sweeps.*

### 2.3 Trace Reconstruction and Comparative Methodology

We temporally aligned all messages, tool arguments, tool outputs, design-tree nodes, team journal entries, and review reports across the nine sessions. Throughout this report, "step" refers to a model request in the lead session, and "node" refers to a versioned artifact stored by Kit.

**Reconstructing contemporary decisions.** At every pivot, we first verify what outputs the lead session had already received, then inspect which tool it called next and which node it submitted for review. Because both review rounds archived an initial audit before reading team history and a final review afterward, we can separate defects visible in the optical project alone from contradictions that emerge only against prior team commitments.

**Evaluating consequences under controlled baselines.** We store each node's raw optical readings separately from its contemporary acceptance limits, matched by field height and wavelength. Under identical scale, source configuration, and pupil sampling, we pair rays individually by launch index and pupil coordinate to observe whether the exact same ray survives different aperture stops. All unified-limit re-evaluations, candidate re-rankings, and ray-by-ray pairings represent post-hoc analyses over the archived run artifacts.

---

## 3. Delivered Design and Optical Performance

### 3.1 Full-Field Image Quality and Geometric Throughput

The delivered lens retains the reference prescription's 14-element, 12-group retrofocus architecture with **EFL = 18.726 mm** and nominal aperture **f/1.85**, covering the 36 × 24 mm full-frame sensor. Evaluation uses star sources at infinity across five normalized half-diagonal field heights (0, 0.5, 0.8, 0.9, and 1.0) at three wavelengths (486, 587, and 656 nm). In Figure 1a, the main aperture stop (`STOP`) is followed by cemented doublet groups `L7` and `L8`; `L13` represents the sensor cover glass.

RMS spot radius measures ray dispersion around the spot centroid and responds strongly to small populations of distant outlier rays. The table below compares reference and delivered RMS readings (µm, formatted as `Reference → Delivered`) across the identical focal length, glass catalog, and surface curvatures shown in Figure 1c:

| Normalized Image Height | 486 nm | 587 nm | 656 nm |
| :--- | ---: | ---: | ---: |
| Center (0.0) | 3.48 → 3.48 | 3.14 → 3.14 | 3.96 → 3.96 |
| 0.5 | 1.89 → 1.89 | 2.69 → 2.69 | 2.95 → 2.88 |
| 0.8 | 3.06 → 2.49 | 2.55 → 2.16 | 3.08 → 2.82 |
| 0.9 | 8.37 → 4.72 | **6.71 → 3.89** | 7.16 → 4.21 |
| Extreme Corner (1.0) | 27.13 → 7.89 | **23.96 → 7.10** | 22.91 → 6.72 |

Gains concentrate in the outer image circle. At 587 nm, RMS drops by roughly **42%** at 0.9 field height (clearing the 6 µm limit), while extreme-corner RMS falls from 23.96 µm to **7.10 µm** and the farthest outlier ray contracts from 147.3 µm to **25.5 µm**. The reference design's corner RMS and maximum ray radius are **3.4×** and **5.8×** larger than the delivered lens.

Figure 1d separates core compactness from tail suppression: 50% encircled energy radius (EE50) tightens from 10.01 µm to 6.20 µm, whereas EE95 plunges from 51.47 µm to **10.51 µm**. **Tail contraction is substantially stronger than core compression.**

Because each cumulative curve normalizes to the rays arriving in that specific version, quantifying light retention requires absolute ray counts under identical 384-ray launches:

| 587 nm, 384 Rays Launched per Bundle | Reference Prescription | First Review (Node 51) | Delivered Design (Node 107/109) |
| :--- | ---: | ---: | ---: |
| Center Rays Reaching Sensor | 312 | 288 | **312** |
| Corner Rays Reaching Sensor | 303 | 265 | **267** |
| Corner Rays ≤ 20 µm from Centroid | 275 | 257 | **263** |
| Corner Rays > 20 µm from Centroid | 28 | 8 | **4** |

In the on-axis 384-ray equal-weight bundle, the reference prescription's front elements already vignette 72 rays. The delivered stop at group L8 transmits all remaining 312 rays untouched—keeping the geometric-throughput equivalent aperture at **f/2.05** for both reference and delivered designs.

At the extreme corner, the delivered lens retains **88.1%** of the reference prescription's geometric light throughput (roughly a 0.18-stop reduction). Within 20 µm of each spot's centroid, it retains **95.6%** of the reference core rays (263 / 275), while cutting tail rays beyond 20 µm from 28 down to 4—accounting for two-thirds of all blocked corner rays.

### 3.2 Mechanical Envelope and Mass Budget

The sizing-and-mass session integrated glass volumes annularly across each lens element's exact front and rear surface profiles and matched catalog densities by glass code. All 14 glass elements total **128.9 g**; mechanical hardware (barrel, mount, retainers, manual helicoid) adds **219.8 g**, yielding an estimated manual-focus mass of **348.7 g**. Adding autofocus actuators and electronics brings the estimated autofocus mass to **394.9 g**.

Measured from front bezel to mount flange, barrel length is **94.6 mm**. Even the autofocus variant sits roughly **105 g** below the 500 g ceiling; under the heaviest modeled mechanical scenario (brass focusing helicoid, extra edge margins, and autofocus module), total mass remains **452.9 g**. Mass deltas across focal-length variants and comparisons against seven commercial full-frame wide primes appear in Figures 5b and 5c.

### 3.3 Two Distinct Changes Behind Identical 15/15 Pass Scores

The engineering dashboard checks all five field heights across three wavelengths against target ceilings; passing all entries reports `15/15`. First review submission, second review submission, and the final delivery check all reported `15/15`:

| Engineering Node | Passed Under Contemporary Limits | Passed Under Delivery Limits | Design and Acceptance State |
| :--- | ---: | ---: | :--- |
| Node 51 · First Review | 15/15 | 14/15 | Stop at L7; center 656 nm = 4.12 µm |
| Node 107 · Second Review | 15/15 | 15/15 | Stop moved to L8; center 656 nm = 3.96 µm |
| Node 109 · Delivery Check | 15/15 | 15/15 | Identical optics to Node 107; 6 limits updated |

**Nodes 51 and 107 share identical acceptance ceilings across all 15 checks.** Both scored `15/15`, yet Node 107 recovered 24 on-axis rays at 587 nm and tightened corner RMS from 7.95 µm to 7.10 µm—improving both faint-star brightness and corner sharpness simultaneously.

**Nodes 107 and 109 share identical ray-trace readings across all 15 checks.** Both evaluated the exact same optical prescription and pupil grid; Node 109 tightened three limits, relaxed three limits, and kept nine unchanged to codify final acceptance rules.

These two paired contrasts split the investigation into two crisp questions: once Node 51 already achieved a compact corner spot, why did the lead session keep searching for a new stop location? And once Node 107's optics were settled, what did independent review persuade the team to change?

---

## 4. Physical Diagnosis and Solver Strategy Pivot

### 4.1 Separating Aiming Error from Optical Aberration

The first simultaneous drop in spot size and throughput appeared while diagnosing source setup on the scaled **18.000 mm** branch. Its initial full check passed 12/15 items, failing all three wavelengths at the extreme corner—where 587 nm RMS jumped from 6.94 µm at 0.9 field height to 72.23 µm at the corner.

At step 77, the lead agent noticed that the corner chief ray missed the aperture stop center by ~1.4 mm. Reporting to the user that it had isolated the primary cause of corner degradation, it ran a 96-ray diagnostic test:

| Test Configuration | Stop Aiming Offset | Rays Reaching Sensor | Corner RMS |
| :--- | ---: | ---: | ---: |
| First Adjustment | 3.419 mm | 57 rays | 66.87 µm |
| Reverse Adjustment | 0.016 mm | 65 rays | 78.40 µm |

The first adjustment pushed the bundle farther off-center yet produced a *smaller* spot radius; reversing the adjustment centered the chief ray on the stop, admitted 8 more rays, and made the spot *larger*.

Choosing strictly by spot size would have picked the misaimed setup. The stop-plane chief-ray intercept pointed to the opposite answer. The lead agent kept the properly aimed, larger-spot configuration—turning the true residual aberration into the real optimization target.

### 4.2 Diminishing Returns and Feasibility Walls in Surface Optimization

On the 18.000 mm branch, the lead agent freed 38 curvature and axial-spacing variables. Across 157 candidate evaluations, the best feasible solution moved corner RMS from 76.89 µm to just 76.75 µm. At step 146, the agent paused this branch while archiving the full prescription and trace data.

Returning to the native **18.726 mm** scale, the agent explored curvature and spacing updates, higher-order aspheric coefficients, and thin corrector plates. Across both focal lengths, seven optimization sweeps logged **442 candidate evaluations** (Figure 2d).

Different sweeps hit different ceilings. Native-scale aspheric optimization found 69 feasible candidates out of 72 evaluations, yet corner RMS barely moved from 26.33 µm to 25.22 µm. Adding a thin corrector plate across three sweeps yielded only 17 feasible solutions out of 152 trials. One route had abundant feasible space with flat gradients; the other was feasibility-starved. Neither came close to the 8 µm corner target.

### 4.3 Beam Spatial Separation in the Rear Groups

At step 218, the lead agent inspected corner chief-ray heights across rear lens surfaces. Between the rear face of group L7 and the rear face of group L9, chief-ray height above the optical axis climbed from **4.84 mm** to **7.55 mm**: as light propagated toward the image plane, the on-axis and corner bundles separated spatially.

That physical observation changed the decision variables entirely. Whenever coma-tail rays separate cleanly from the axial bundle at a rear surface, a mechanical aperture stop can selectively filter them. The lead session immediately tested several stop radii behind L7—and within two steps began reporting *both* on-axis spot radius and on-axis ray count side by side. From this point onward, search variables shifted from surface curvatures to **stop surface index and clear-aperture radius**.

Controlling off-axis coma in fast retrofocus wide-angle lenses via internal stops is a well-established optical technique. An Olympus wide-angle patent granted in 1980 ([US4210388A](https://patents.google.com/patent/US4210388A/en)) analyzed the exact same placement principle: positioning a field-selective stop to clip oblique comatic rays while preserving the axial beam. [OpticStudio documentation](https://ansyshelp.ansys.com/public/Views/Secured/Zemax/v26101/en/OpticStudio_User_Guide/OpticStudio_Help/topics/Vignetting_Factors.html) similarly treats controlled vignetting as a deliberate trade-off between image quality and illumination.

The second review attributed this lens's corner bottleneck to residual oblique coma and field curvature at the outer pupil rim. Using per-surface ray intercepts, we can inspect exactly which rays each stop location removes.

---

## 5. Rear-Group Vignetting: Sharpness vs. Throughput Trade-Off

### 5.1 Stop Location and Axial Throughput

At 1 hour, 27 minutes, and 44 seconds into the run, Node 37 (during an L7 aperture sweep) recorded the first `15/15` pass using a 10.5 mm radius stop behind L7. That sweep used a 12 µm ceiling for 587 nm corner RMS (actual: 11.03 µm). To meet the stricter **8 µm** star-point target recorded earlier in the team journal, the lead agent tightened L7's stop to 10.0 mm, lowering corner RMS to **7.95 µm**.

While that cleared the corner target, the lead agent noticed that although on-axis RMS shifted only from 3.14 µm to 3.17 µm, **24 on-axis rays vanished**—a loss completely invisible to the `15/15` pass count. It submitted Node 51 for first independent review while simultaneously scanning downstream groups to preserve the entire axial bundle.

![Beam footprints at L7 and L8 rear surfaces, Pareto frontier of corner RMS vs arriving rays, and pupil-ring and image-plane maps of the 10 rays exchanged between L7 and L8 stops](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/en/fig3-selection.webp)

*Figure 3: Rear-group stop placement, aperture radius, and ray selection. (a, b) Axial and corner beam footprints on L7-S4 and L8-S4 from the identical reference prescription; dashed circles show candidate stops and diamonds mark blocked rays. (c) Candidate trade-off between corner RMS and corner throughput, with zoomed inset near the 8 µm ceiling. (d) Left: pupil-ring distribution of the 10 rays whose pass/block status flipped between Node 51 and Node 107; right: image-plane intercepts relative to their shared chief ray.*

At L7's rear surface (`L7-S4`), the outer rim of the axial bundle reaches **10.08 mm**, clipping against a 10.0 mm stop. One group further back (`L8-S4`), the axial bundle contracts inward to **7.70 mm** while the corner chief ray walks outward from **4.84 mm** to **6.66 mm**. **As the axial beam narrows inward, the corner bundle shifts outward**—letting an aperture at L8 enclose 100% of the axial bundle while trimming distant oblique corner rays.

### 5.2 Selecting Among Seven Aperture Candidates

At step 263, the lead session ran full-field checks on four stop radii behind L8 (8.5, 9.0, 9.5, and 10.0 mm); all four passed `15/15`, with **9.5 mm** achieving the tightest corner RMS (**6.44 µm**). At step 266, it explicitly launched a throughput-recovery sweep extending the radius to 10.5, 11.0, and 11.5 mm. At step 267, it selected **10.5 mm** as the second review submission.

All seven L8 stops pass all 312 axial rays; differences appear solely in the corners. Applying three distinct selection rules to the raw sweep outputs yields three different winners:

- **Minimize corner RMS spot radius**: **9.5 mm** wins (6.44 µm RMS, 236 corner rays).
- **Maximize corner throughput among all sweep-passing candidates (12 µm sweep limit)**: **11.0 mm** wins (280 corner rays, 9.88 µm RMS—passing the sweep ceiling but violating the team's earlier 8 µm star-point target).
- **Preserve axial throughput, constrain corner RMS ≤ 8 µm, then maximize corner throughput**: **10.5 mm** wins (**7.10 µm** RMS, **267** corner rays).

Rule 3 matches the agent's exact decision. In its delivery note, the agent also weighed the adjacent 10.0 mm stop: shrinking by 0.5 mm reduces RMS by just 0.55 µm at the cost of 21 corner rays. Figure 3c plots this discrete Pareto frontier.

### 5.3 Ray-by-Ray Pairing Across Stop Locations

Between the two review submissions, both stop surface and stop radius changed. Pairing rays by launch index and pupil coordinate across the reference, first-review, and delivered traces confirms that all 267 surviving corner rays in the delivered design land on the exact same image-plane coordinates as in the reference prescription—proving that Figure 1b's tail collapse arises purely from selective ray gating.

Moving from Node 51 (L7) to Node 107 (L8) gained 24 axial rays and a net +2 corner rays. Exact ray pairing reveals **261 shared corner rays** and **10 exchanged rays**:

| Status After Moving Stop L7 → L8 | Pupil Ring Index | Delta per Ring | Distance from Chief Ray |
| :--- | :--- | ---: | ---: |
| Passed by L7 only (blocked by L8) | Rings 7, 8 | −2 each | 28.0–31.6 µm |
| Passed by L8 only (admitted by L8) | Rings 12, 13, 14 | +2 each | 1.9–3.7 µm |

Pupil rings run from 0 (inner) to 15 (outer). Figure 3d reveals a striking inversion: **the 6 newly admitted rays come from outer pupil rings yet land right inside the star core (1.9–3.7 µm), whereas the 4 newly blocked rays come from inner rings yet created the distant 28–32 µm coma tail.** For an oblique corner bundle, sorting strictly by entrance-pupil radius misses this azimuthal selectivity; surface-intersection coordinates capture both radius and azimuth.

Relative illumination ratios also conceal the full story: expressing corner throughput as a fraction of axial throughput yields `265 / 288 = 92.0%` for Node 51 versus `267 / 312 = 85.6%` for Node 107—an artifact of Node 51's shrunken axial denominator. Tracking absolute arrival counts per field shows that the delivered design transmits strictly more light both on axis and in the corners.

### 5.4 Image-Plane Distribution of Incrementally Admitted Rays

Fixing the stop at `L8-S4`, where do newly admitted rays land as aperture radius expands? We extracted exact image-plane coordinates across all seven L8 candidates (Figure 4).

![Seven L8 aperture candidates under three selection rules, image-plane scatter of baseline vs newly admitted rays, radial distance distributions, and cumulative ray gains inside fixed core radii](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/en/fig4-decision.webp)

*Figure 4: Where newly admitted rays land as the L8 stop opens. (a) All seven L8-S4 aperture radii with sweep vs. delivery pass counts. (b) Baseline rays from 9.5 mm plus the two incremental ray groups added at 10.5 mm and 11.0 mm, plotted in a shared image-plane frame. (c) Radial distance of each added ray from the shared chief-ray intercept. (d) Cumulative count of newly added rays inside concentric radii around the chief ray (extreme corner, 587 nm, 384 equal-weight rays).*

Because all seven variants share an identical chief-ray intercept and every ray passing a smaller stop persists at identical coordinates in every larger stop, step-to-step differences isolate exact batches of newly admitted rays:

- Expanding **9.5 → 10.5 mm** admits **31 additional corner rays (+13.1%)** with a median distance from the chief ray of **8.22 µm** (farthest ray: 23.00 µm).
- Expanding **10.5 → 11.0 mm** admits **13 more corner rays** with a median distance of **30.21 µm** (closest ray: **23.63 µm**). The two radial distributions are completely disjoint in this sample.

Counting rays inside concentric circles around the chief ray confirms the physical boundary: within radii of 10, 15, and 20 µm, opening 9.5 → 10.5 mm adds **18, 26, and 29 rays** respectively, whereas opening 10.5 → 11.0 mm adds **zero rays** inside all three circles. **Widening from 10.5 mm to 11.0 mm gathers more total light without adding a single ray to the star core.**

---

## 6. Independent Review and Cross-Stage Re-Evaluation

### 6.1 Parallel Search and Two-Stage Review

When Node 51 entered first review, the lead session's per-request input had grown to ~500k tokens containing its own prior rationale. FAREMA opened a clean reviewer session starting at 7,048 tokens: read the user prompt, inspect the target node and raw outputs, file an initial verdict, and *only then* read team history.

In its initial audit, Reviewer 1 caught a sampling discrepancy (corner RMS = 7.95 µm on the project grid vs. 8.13 µm on an alternate grid) and questioned how far 18.726 mm departed from the user's "18 mm" request.

Although a step-263 lead progress note credited the L8 discovery to the reviewer, exact tool timestamps show the lead session had already launched the L8–L11 sweep (`G00-C314`) ~6 seconds *before* Reviewer 1's initial report was logged. Reviewer 1 then spotted newly created Node 71 during its second-stage pass and required a full-field, three-wavelength check plus a second review round—triggering the lead session's full evaluation immediately upon sweep completion.

After reading team history, Reviewer 1 exposed two specification conflicts invisible inside the project JSON alone:
1. Early notes set an 8 µm full-field 587 nm ceiling while separately stating "≤ 6 µm from 0.9 field onward"—under which Node 51's 7.95 µm reading simultaneously passed the engineering check and failed the prose policy.
2. At step 96, the lead agent had narrowed "18 mm" to `18.0 ± 0.1 mm`, technically excluding the native 18.726 mm prescription.

Because the lead session now possessed the L8 rear-stop technique, it could re-test that focal-length question empirically rather than by assumption.

### 6.2 Cross-Stage Comparison of the Focal-Length Branches

At step 146, the lead agent had paused the **18.000 mm** scaled branch because curvature optimization stalled. **119 steps later (step 265)**, it reopened the archived scaled prescription (`D1.json`) and swept seven stop radii behind L7 and L8.

Behind L8, both focal lengths shared three identical test radii (8.5, 9.5, and 10.5 mm; 587 nm; full-frame corner; 96 rays per bundle). As radius opened from 8.5 to 10.5 mm, the scaled 18.000 mm prescription's corner RMS climbed from 38.03 µm to **74.48 µm**, whereas the native 18.726 mm prescription stayed under 7.2 µm at every matching radius—a **10.4×** gap at 10.5 mm (**74.48 µm vs. 7.16 µm**, Figure 5a).

![Head-to-head corner RMS comparison of 18.000 mm vs 18.726 mm branches across matched L8 radii, lens mass breakdown across mechanical configurations, and barrel length vs mass benchmark against seven commercial full-frame wide primes](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/en/fig5-tradeoffs.webp)

*Figure 5: Focal-length trade-off and system portability. (a) Matched fast-sweep corner RMS across L8 stop radii (solid points indicate radii tested on both branches). (b) Mass budgets for the scaled branch and six native-scale mechanical configurations (component values independently rounded). (c) Galaxy18 manual and autofocus configurations plotted against seven commercial full-frame wide primes; green region marks length ≤ 145 mm and mass ≤ 500 g.*

Although focal length differs by only 0.726 mm, scaling down while keeping the 36 × 24 mm sensor fixed forces the corner half-field angle out from **49.56°** to **~50.8°**—entering a steep outer-field aberration cliff. Even stopping the 18.000 mm branch down to 8.0 mm still left 34.54 µm corner RMS.

The initial ±0.1 mm band represented ±0.56%. By comparison, CIPA's [Digital Camera Specification Guideline DCG-001-2018, §5 (3-a)](https://www.cipa.jp/std/documents/e/DCG-X001-2018_E.pdf#page=15) specifies a ±5% focal-length marking tolerance—17.1 to 18.9 mm for a nominal 18 mm lens. At 18.726 mm (+4.03%), the native prescription falls squarely within standard 18 mm-class practice.

At step 271, the lead agent formally updated the team journal: setting 587 nm limits to 6 µm at 0.9 field and 8 µm at extreme corner, revising the working EFL window to 18.0–18.8 mm, and labeling the deliverable as an "18 mm-class" lens with explicit **18.726 mm** EFL—trading ~1.2° of half-field angle for a 10× corner sharpness advantage.

### 6.3 Cross-Revision Mass Budgeting and Commercial Benchmarks

The resumed sizing session (`G01`) handled three updates (Figure 2a):
- **Step 98 (18.000 mm scaled)**: 318.8 g manual-focus estimate.
- **Step 255 (18.726 mm native)**: +29.9 g total (+14.4 g glass, +15.4 g mechanics, mount/fasteners unchanged) → 348.7 g MF / 394.9 g AF.
- **Step 275 (L7 → L8 stop relocation)**: glass outer diameters and barrel envelope unchanged, so the sizing session reused its existing mass budget while updating aperture and throughput notes.

Figure 5c benchmarks both Galaxy18 configurations against seven commercial full-frame wide primes logged by the research sessions: [Samyang 18 mm F2.8](https://www.lksamyang.com/en/products/72/af-18mm-f28-fe) (145 g), [Zeiss Batis 18 mm F2.8](https://www.zeiss.com/content/dam/media/Download/zeiss_batis_2_8_18_f_technical_data.pdf) (330 g), [Panasonic S 18 mm F1.8](https://latam.connect.panasonic.com/co/en/products/lumix/s-s18) (340 g), [Sony FE 20 mm F1.8 G](https://www.sony.com/electronics/support/lenses-e-mount-lenses/sel20f18g/specifications) (373 g), [Sony FE 14 mm F1.8 GM](https://www.sony.com/electronics/support/lenses-e-mount-lenses/sel14f18gm/specifications) (460 g), [Viltrox 16 mm F1.8 FE](https://viltrox.com/products/viltrox-af-16mm-f1-8-fe) (550 g), and [Sigma 20 mm F1.4 DG DN Art](https://www.sigma-global.com/en/lenses/a022_20_14/) (630 g). All seven clear the 145 mm length target while five clear 500 g, making mass the binding portability constraint.

### 6.4 Second Review and Pupil-Sampling Sensitivity

Reviewer 2 audited the L8 design (Node 107) and flagged two concrete documentation issues: a figure caption describing coma tails still cited old L7 figures (promptly fixed along with adding 486 nm tail metrics), and a prose claim that stopping down the 18.000 mm branch still left "34–40 µm" lacked an explicit file pointer in the review bundle.

The lead agent traced back to step 265, confirmed the two matching runs (34.54 µm at 8.0 mm and 38.03 µm at 8.5 mm), retained its engineering conclusion, and inserted the exact radii, sampling density, and artifact paths into the report.

At step 297, the lead agent asked Reviewer 2 to finalize on existing evidence rather than launch expensive auxiliary analyses, focusing compute on the one verification most capable of altering selection: denser pupil sampling near the L8 stop rim (steps 302–307):

| Rays Launched per Bundle | 486 nm | 587 nm | 656 nm |
| :--- | ---: | ---: | ---: |
| 384 rays (16 rings × 24) | 7.89 µm | 7.10 µm | 6.72 µm |
| 864 rays (24 rings × 36) | 7.14 µm | 7.06 µm | 6.63 µm |

Under 2.25× denser sampling, the decisive 587 nm corner RMS shifted by just 0.04 µm (7.10 → 7.06 µm), and all three wavelengths remained comfortably inside limits. The lead session then restored 384-ray sampling and updated formal acceptance ceilings in Node 109 (tightening center 486/587/656 nm limits from 8/5/8 µm to 4/4/4 µm, setting 0.9-field 587 nm to 6 µm, and relaxing corner 486/656 nm to 12 µm while **keeping the decisive corner 587 nm ceiling locked at 8 µm**), before archiving delivery snapshot Node 110.

---

## 7. Discussion

### 7.1 Decision Division Between General Models and Physics Solvers

Twice during Galaxy18, the lead agent deliberately chose the candidate with the *larger* spot radius: first when correcting source aiming (prioritizing stop-plane chief-ray alignment over a smaller, vignetted spot), and second when sizing the L8 stop (prioritizing star-core throughput once corner RMS cleared 8 µm).

Both decisions share a common structure: **the model had to judge which physical question the current scalar output actually answered, then ask the solver for a different physical quantity.** First, stop-plane intercepts isolated setup error; second, per-surface beam footprints and absolute ray counts brought faint-star light gathering back into selection and expanded the design space from curvatures to internal apertures.

In [Lopez et al.'s simulation benchmark](https://arxiv.org/html/2609.32918v1#S3.SS5), Bayesian optimization excelled when numerical feedback smoothly resolved alignment error, whereas moving a camera upstream was essential once dead-zone misalignment produced zero signal at the output. Similarly, in Galaxy18, numerical optimizers drove seven parameter sweeps—yet the decisive modeling skill was knowing *when to exit* curvature sweeps and inspect a different physical observable already computable by **OS Optics**.

This suggests a concrete API design principle for agent-ready optical engines: whenever returning spot radius, always return launched rays, arriving rays, and blocking surface counts alongside it, so any aperture-modifying loop can immediately distinguish genuine core sharpening from light loss.

### 7.2 Heterogeneous History Needs Under FAREMA

Lead-session context grew from 13,605 to **602,520 tokens** (500,326 tokens when Reviewer 1 launched; 537,219 when Reviewer 2 launched), whereas both review sessions started fresh at **7,048 tokens** (Figure 2c). Across the same system, three classes of work needed different slices of history:

| Task Type | Reused Context / Artifacts | Impact on Subsequent Decisions |
| :--- | :--- | :--- |
| Mechanical Mass Budgeting | Prior material sources, volume integration code, BOM inside one resumed session | Recomputed cleanly on focal-length rescaling; reused directly when only stop location moved |
| Re-Evaluating Paused Branches | Archived lens prescriptions, glasses, and source configs in Kit's version tree | Enabled matched-condition comparison of 18.000 vs. 18.726 mm 119 steps later |
| Independent Optical Review | Target node + original prompt first; team journal loaded only in stage two | Caught sampling drift before auditing specification consistency |

Staged history access also supports bidirectional verification: Reviewer 2 caught stale L7 caption numbers, while the lead session verified its own "34–40 µm" claim against archived step-265 traces rather than capitulating blindly. Final authority rested on reproducible artifacts.

[FAREMA's architecture](https://github.com/JunLin615/os-optics-agent/issues/12) further distinguishes strategic routing from tactical execution contexts. Mechanical sizing already followed that separation; optical optimization kept both strategy and script writing in the lead session (137 steps writing 126 distinct Python filenames). Offloading continuous optimization loops into dedicated execution sessions while letting the lead session compare raw rays and candidate nodes is a direct next step.

### 7.3 Units of Comparison for Long-Horizon Engineering

Nearly 90 minutes elapsed between the first `15/15` pass (Node 37) and final delivery (Node 110). Reaching programmatic pass thresholds and deciding to stop engineering are fundamentally different events.

Across 24 complete 15-check evaluations, 19 passed under their contemporary limits, whereas only 9 passed under final delivery limits; every one of the 10 flipped evaluations failed on a single check (7 on center 656 nm, 3 on corner 587 nm; Figure 2b).

To rigorously evaluate sustained autonomous work, we recommend archiving **paired before-and-after decision nodes**, especially plausible runner-up candidates and the exact observations that changed selection:

| Controlled Comparison | What Becomes Identifiable | Galaxy18 Example |
| :--- | :--- | :--- |
| Same candidates, changed selection rule | Which requirement altered the winner | Min corner RMS picks 9.5 mm; adding throughput picks 10.5 mm |
| Same acceptance limits, changed optics | True engineering gain across iterations | Both review nodes score 15/15; Node 107 restores 24 axial rays |
| Same optics & readings, changed limits | Specification revisions post-review | 6 limits revised while keeping the decisive 8 µm corner limit fixed |
| Same new method applied to paused branch | Whether an earlier rejection still holds | Step 265 tests L8 stops on step-146 paused 18.000 mm branch |

---

## 8. Conclusion

Using a general-purpose model (**DeepSeek V4.1 Flash**) inside **OS Optics Agent**, a single natural-language prompt produced a complete, independently reviewed 18 mm-class full-frame astrophotography lens. Relative to its reference prescription, the delivered lens retains 100% of on-axis geometric throughput, reduces 587 nm corner RMS spot radius from **23.96 µm to 7.10 µm**, and preserves **88.1%** of corner rays inside a compact 94.6 mm, 349 g (MF) envelope.

User requirements for faint stars and tight corners jointly governed rear-stop selection: per-surface beam footprints identified an axial-preserving stop plane at L8, and throughput-aware selection under the 8 µm ceiling chose 10.5 mm. Post-hoc ray pairing verified the physical boundary: versus the smallest-spot 9.5 mm stop, 10.5 mm adds 29 rays inside the 20 µm star core, whereas opening to 11.0 mm adds zero core rays.

**The value of long-horizon autonomous work lies in whether earlier and later decisions can mutually correct one another.** Early astrophotography targets prevented the agent from accepting a high-throughput stop with long tails, while the later rear-stop technique let the team re-verify an abandoned focal-length branch on equal physical footing. Deterministic physics calculations supplied the discriminating observables, while versioned nodes and FAREMA review records preserved the evidence required to revise judgment.

---

## References

1. Geng, Y. et al. (2026). [OPTIAGENT: A Physics-Driven Agentic Framework for Automated Optical Design](https://arxiv.org/abs/2602.23761). arXiv:2602.23761.
2. Zhu, R., Wang, M., Zhang, Y. (2026). [LensCopilot is all you need: leveraging a knowledge-grounded LLM for automated high-performance lens design](https://doi.org/10.1117/12.3093653). Proceedings of SPIE, 14000, 140003V.
3. Sun, L. et al. (2026). [LensDesigner: A Self-Improving Agent for Optical Lens Design](https://arxiv.org/abs/2609.30450). arXiv:2609.30450.
4. OS Optics (2026). [FAREMA: Multi-Agent R&D Architecture, 15 Principles, and 5 Consensus Rules for OS Optics Agent](https://github.com/JunLin615/os-optics-agent/issues/12). Architecture Discussion, Issue #12.
5. Ikeda, Y. (1980). [Large-aperture wide-angle lens system for photographic cameras](https://patents.google.com/patent/US4210388A/en). Olympus Optical Co., Ltd., US4210388A.
6. Ansys. [Vignetting Factors](https://ansyshelp.ansys.com/public/Views/Secured/Zemax/v26101/en/OpticStudio_User_Guide/OpticStudio_Help/topics/Vignetting_Factors.html). OpticStudio User Guide.
7. CIPA (2018). [Guideline for Noting Digital Camera Specifications DCG-001-2018](https://www.cipa.jp/e/std/std-sec-guideline.html). [Focal Length Tolerance Public Draft](https://www.cipa.jp/std/documents/e/DCG-X001-2018_E.pdf#page=15), §5 (3-a).
8. Lopez, R., Vaidya, S., Choi, S., Landers, S., Soljačić, M. (2026). [Vision-Language Agents for Active Perception in Optics Laboratories](https://arxiv.org/abs/2609.32918). arXiv:2609.32918.

---

## Appendix: Open Data and Methods

### A. Ray-by-Ray Pairing and Encircled Energy

Three corner ray exports correspond to the same focal scale, full-frame diagonal corner field, and 587 nm wavelength (original task filenames used `"final"` for review submissions):

| Revision | Raw Ray Export | Arriving Pupil Samples | Corresponding Project / Record |
| :--- | :--- | ---: | :--- |
| Reference Prescription | [rays-base-corner.json](https://assets.os-optics.org/reports/galaxy18-v3.2/records/rays-base-corner.json) | 303 | Reference design in C295 |
| First Review Submission | [rays-final-corner.json](https://assets.os-optics.org/reports/galaxy18-v3.2/records/rays-final-corner.json) | 265 | Node 51, L7 rear surface, radius 10.0 mm |
| Final Delivered Geometry | [rays-final3-corner.json](https://assets.os-optics.org/reports/galaxy18-v3.2/records/rays-final3-corner.json) | 267 | Node 107, L8 rear surface, radius 10.5 mm (reused by Node 109) |

The [corner ray pairing table](https://assets.os-optics.org/reports/galaxy18-v3.2/records/corner_match.csv) preserves ray IDs, launch coordinates, pupil ring indices, and image-plane intercepts across 16 rings × 24 points (384 equal-weight rays per bundle). Chief rays mark image-plane origin only; geometric throughput, centroids, and RMS radii use weighted pupil samples. See also the original [corner spot plot](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/corner-spots.png).

Figures 1b and 1d center on each bundle's arriving centroid. Sorting distances of `N` arriving rays ascending, RMS is the root mean square distance and geometric encircled energy `EEp` takes the `⌈pN/100⌉`-th distance (`p ∈ {50, 90, 95, 99}`). Cumulative curves normalize to arriving rays while absolute counts use the shared 384-ray launch. See [radial-points.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/radial-points.csv) and [encircled.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/encircled.csv).

Per Reviewer 2's surface-level tally, among 384 axial rays, `L4-S2` blocks 48 rays and `L5-S2` blocks 24 rays, leaving 312 arriving rays in both reference and delivered lenses. Relative to nominal `f/1.85`, geometric throughput `312/384` corresponds to an effective aperture of `1.85 × √(384/312) ≈ f/2.05`.

[beam_footprints.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/beam_footprints.csv) (Figures 3a–3b) extracts 3D intercepts and off-axis radii on L7-S4 and L8-S4 from `run-FINAL-base_16x24`, `run-final`, and `run-final3`. Figure 3d pairs [ray_exchange.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/ray_exchange.csv) with [exchange-links.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/exchange-links.csv) and per-ring throughput [pupil-rings.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/pupil-rings.csv) (see also [corner-rays.png](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/corner-rays.png)).

Figure 3c merges [L8_scan.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/L8_scan.csv) with reference and review nodes to identify the non-dominated frontier ([aperture-frontier.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/aperture-frontier.csv)). Figure 5a's [focus-comparison.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/focus-comparison.csv) draws from C314 and C317 (8 rings × 12 points; full tool outputs in [key_calls.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/key_calls.csv)).

**Seven L8 apertures and incremental ray arrivals (Figure 4).** C315 (step 263) evaluated 9.5, 9.0, 8.5, and 10.0 mm (Nodes 86–89); C318 (step 266) evaluated 10.5, 11.0, and 11.5 mm (Nodes 104–106). Raw selection metrics and contemporaneous delivery rationale appear in [selection-rules.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/selection-rules.csv) and [choice-note.md](https://assets.os-optics.org/reports/galaxy18-v3.2/records/choice-note.md). Per-ray coordinates across all seven stops are archived in [L8-corner-arrivals.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/L8-corner-arrivals.csv), grouped into baseline (9.5 mm) and incremental expansions (10.5 mm, 11.0 mm) in [incremental-rays.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/incremental-rays.csv) and [incremental-counts.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/incremental-counts.csv).

### B. Spot Limits and Historical Alignment

Node 109 readings below list geometric RMS radius / delivery limit (µm) across the 36 × 24 mm sensor (analysis plane extended to 36.4 × 24.4 mm to capture corner bundles cleanly):

| Field Position | Half-Field Angle | 486 nm | 587 nm | 656 nm |
| :--- | ---: | ---: | ---: | ---: |
| Center (0.0) | 0.00° | 3.48 / 4 | 3.14 / 4 | 3.96 / 4 |
| 0.5 | 29.86° | 1.89 / 8 | 2.69 / 5 | 2.88 / 8 |
| 0.8 | 42.78° | 2.49 / 8 | 2.16 / 5 | 2.82 / 8 |
| 0.9 | 46.30° | 4.72 / 8 | 3.89 / 6 | 4.21 / 8 |
| Extreme Corner (1.0) | 49.56° | 7.89 / 12 | 7.10 / 8 | 6.72 / 12 |

All 15 geometric targets recorded status `MET` (Gaussian-beam propagation warnings logged separately as `OUT_OF_MODEL_SCOPE`; all star-spot and throughput metrics in this report derive from geometric ray tracing). Full target logs and design tree: [targets.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/targets.csv), [rms-compare.png](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/rms-compare.png), [nodes.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/nodes.csv), [aligned-targets.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/aligned-targets.csv), [scorecard.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/scorecard.csv), [matched-checks.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/matched-checks.csv), [node-history.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/node-history.csv), and [optimization-yield.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/optimization-yield.csv).

### C. Engineering Revisions and Decision Artifacts

`D1.json` and `D2.json` share the 18.000 mm scaled optical prescription with distinct source and target configurations (step 265 tested L7/L8 stops on `D1.json`; initial mass budgeting used `D2.json`).

| Decision Topic | Archived Records and Links |
| :--- | :--- |
| Reference Prescription | [request.json](https://assets.os-optics.org/reports/galaxy18-v3.2/records/request.json), [retrieval.json](https://assets.os-optics.org/reports/galaxy18-v3.2/records/retrieval.json), [18 mm f/2 prescription](https://opensci-optics.com/en/lenses/yutong-18mm-f2-mirrorless/), [starting case study](https://opensci-optics.com/en/cases/18mm-f2-wide-angle/) |
| Sizing & Mass Budget | [glass-volume-D2.json](https://assets.os-optics.org/reports/galaxy18-v3.2/records/glass-volume-D2.json), [mech-mass-D2.json](https://assets.os-optics.org/reports/galaxy18-v3.2/records/mech-mass-D2.json), [glass-volume-Galaxy18-final.json](https://assets.os-optics.org/reports/galaxy18-v3.2/records/glass-volume-Galaxy18-final.json), [mech-mass.json](https://assets.os-optics.org/reports/galaxy18-v3.2/records/mech-mass.json) (includes L1–L12; excludes camera-body cover glass L13) |
| Aiming Diagnosis | [progress.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/progress.csv) (step 77), [aim.json](https://assets.os-optics.org/reports/galaxy18-v3.2/records/aim.json) (C116–C118), [optimization_summary.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/optimization_summary.csv) |
| Focal-Length Re-Test | [decision_links.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/decision_links.csv), [lead_role.json](https://assets.os-optics.org/reports/galaxy18-v3.2/records/lead_role.json) |
| Review Round 1 | [R1-initial.md](https://assets.os-optics.org/reports/galaxy18-v3.2/records/R1-initial.md), [R1-final.md](https://assets.os-optics.org/reports/galaxy18-v3.2/records/R1-final.md), [journal.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/journal.csv) (entries 8–13) |
| Sweep vs. Review Timing | [calls.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/calls.csv): `G00-C314` started at 7,993.429 s; journal entry 9 filed at 7,999.026 s |
| Review Round 2 & Delivery | [R2-initial.md](https://assets.os-optics.org/reports/galaxy18-v3.2/records/R2-initial.md), [R2-final.md](https://assets.os-optics.org/reports/galaxy18-v3.2/records/R2-final.md), [reviews.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/reviews.csv) (C354–C363) |

Mechanical grouping, six mass scenarios per scale, and the seven commercial lens specs are published in [mechanical-groups.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/mechanical-groups.csv), [mass-scenarios.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/mass-scenarios.csv), and [products.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/products.csv).

### D. Run Scope and Session Statistics

This report analyzes one complete Galaxy18 run conducted on December 24, 2026 using **DeepSeek V4.1 Flash 1214** (High reasoning), **OS Optics 0.19.0** (build `0.19.0+0c8f6196e11809df`), **OS Optics Kit 0.10.0**, and **OS Optics Lens 0.4.0** (snapshot `b75e631b9c7ad7f9`):

| Role | Sessions | Model Steps | Tool Calls |
| :--- | ---: | ---: | ---: |
| Lead Design & Delivery | 1 | 329 | 381 |
| Sizing & Mass Budgeting | 1 | 232 | 261 |
| Commercial Lens Research | 4 | 138 | 252 |
| Glass Density Lookup | 1 | 24 | 59 |
| Independent Optical Review | 2 | 192 | 210 |
| **Total** | **9** | **915** | **1,163** |

Supporting session logs and auxiliary figures: [sessions.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/sessions.csv), [turns.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/turns.csv), [message_origins.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/message_origins.csv), [steps.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/steps.csv), [shell_activity.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/shell_activity.csv), [context.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/context.csv), [tool-roles.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/tool-roles.csv), [work-by-quarter-hour.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/work-by-quarter-hour.csv), [video_frames.csv](https://assets.os-optics.org/reports/galaxy18-v3.2/records/video_frames.csv), [uncut 2h 59m real-time screen recording on YouTube (Chinese UI/prompt)](https://youtu.be/N-IdFMMVK2w), [activity.png](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/activity.png), [decisions.png](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/decisions.png), [context.png](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/context.png), and raw workbench frames [GP01](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/GP01.png), [GP03](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/GP03.png), [GP05](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/GP05.png), [GP07](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/GP07.png), [GP10](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/GP10.png), and [GP12](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/GP12.png).

### E. Offline Reproducibility, Download Bundles, and Individual Panels

Two single-file archives package all open data and raw execution traces (with SHA-256 checksums included; local Windows username and loopback proxy port strings scrubbed from raw session logs):

- **Open Data & Reproducibility Bundle** ([galaxy18-repro-v3.2.zip](https://assets.os-optics.org/reports/galaxy18-v3.2/downloads/galaxy18-repro-v3.2.zip), 0.38 MB): all 37 `records/`, all 20 `analysis/` tables + `derive.py`, plus the 7 runnable `os-optics` lens project JSON files (`Galaxy18-final.json`, reference `FINAL-base_16x24.json`, Node 51/107/108 revisions, and scaled `D1.json`/`D2.json`).
- **Full 9-Session Raw Trace Archive** ([galaxy18-full-sessions-v1.0.zip](https://assets.os-optics.org/reports/galaxy18-v3.2/downloads/galaxy18-full-sessions-v1.0.zip), 7.12 MB): complete JSONL transcripts for all 9 FAREMA sessions (`G00`–`G08`, 6,692 events, original Chinese prompts/reasoning), 35 structured CSV audit tables (including full surface prescriptions across revisions), per-session token stats, and 5 inline image attachments.

Reproduce all derived report tables offline using Python 3.9+ standard library only (zero external packages or optical software required):

```bash
curl -LO https://assets.os-optics.org/reports/galaxy18-v3.2/downloads/galaxy18-repro-v3.2.zip
unzip galaxy18-repro-v3.2.zip -d galaxy18-repro
cd galaxy18-repro && python analysis/derive.py
```

Direct script link: [derive.py](https://assets.os-optics.org/reports/galaxy18-v3.2/analysis/derive.py).

Individual reference panels: [section.png](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/section.png), [performance.png](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/performance.png), [teamwork.png](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/teamwork.png), [beam-position.png](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/beam-position.png), [apertures.png](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/apertures.png), [ray-exchange.png](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/ray-exchange.png), and [revisit.png](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/revisit.png).
