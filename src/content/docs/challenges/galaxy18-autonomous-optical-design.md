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

Of 384 rays launched at 587 nm in the full-frame corner we got 303 through the reference lens and 267 through Galaxy18. We paired up the 267 and checked the intercepts on the sensor. None had moved. Corner RMS went down 70%, from 23.96 µm to 7.10 µm, with no change in any radius of curvature.

In going back over the 110 nodes and the session logs we found the first measurements for a rear stop after the curvature optimization had stalled. Far enough back in the lens the axial bundle clears the stop altogether. We retain 100% of the reference geometric throughput on axis and get 13.1% more rays in the corner than at the setting for minimum RMS on the same surface. On opening up one more increment we counted 13 additional rays in the coma tail, zero within 20 µm of the chief ray.

The specification was for an 18 mm full-frame lens for photographing the Milky Way. From a single prompt OS Optics Agent took nearly three hours (9 FAREMA sessions, 915 model steps, all on DeepSeek V4.1 Flash). The lens measures 94.6 mm in the layout and we estimate 349 g complete with manual focus.

Independent review turned up a discrepancy in what the lead had accepted for 18 mm. A scaled copy of the lens was still on file from a branch abandoned earlier in the run. This gave the lead a second focal length at which to try the rear stop.

**Keywords**: AI Optical Design, Optical Design Agent, Long-Horizon Autonomous Decision-Making, Sustained Engineering, FAREMA, DeepSeek V4.1 Flash, OS Optics

---

## 1. Introduction

> *English translation of the sole user prompt:*  
> "I want to design an 18 mm lens for a full-frame mirrorless camera to hike up a mountain and photograph the Milky Way. First search online to see how large and heavy similar lenses are, then design one for me. Ideally it should be shorter than a smartphone, lighter than a 500 mL bottle of water, capture more faint stars, and keep stars in the four corners free of little tails. Show me progress along the way."

<blockquote lang="zh-Hans">
<p><em>Original Chinese user prompt (verbatim):</em><br />
我想给全画幅微单做支 18mm 镜头，背上山拍银河。先上网看看同类镜头有多大、多重，再帮我设计一支。最好比手机短、比一瓶 500 毫升的水轻，能多拍到些暗星，四角的星星也别拖小尾巴。边做边给我看效果。</p>
</blockquote>

That was our only message. For a corner star we have two uses for much the same part of the ray trace. A ray well out in the tail counts very heavily against us on spot radius. Cut it off at a diaphragm and we lose very little light in the central part of the image. How much farther we can close down before we start cutting into that part matters for the faint stars.

We used the RMS radius about the centroid. In the curvature trials we could follow quite small changes in it from one trial to the next. There is a difficulty with doing this on a diaphragm sweep. A ray stopped anywhere short of the sensor drops out of the calculation entirely, even out of the count we divide by.

For lens design, [OPTIAGENT](https://arxiv.org/abs/2602.23761) uses optical constraints and domain knowledge in training and [LensCopilot](https://doi.org/10.1117/12.3093653) takes a written brief and works out the order in which to run the optimizations. In [LensDesigner](https://arxiv.org/abs/2609.30450) the agent can look up lenses and use both the simulation results and experience on previous jobs.

A related measurement problem came up in the four-mirror cavity of [Lopez et al.](https://arxiv.org/html/2609.32918v1#S3.SS4) When the beam missed the last camera the agent went upstream with the camera to find the beam before moving a mirror. We had a spot reading all the way through our runs, even with quite a bit of the beam missing.

In fact we got the same 15 passes on the spot tests for both lenses sent out for review. On axis the first cut into the beam and the second passed everything the reference passed. We matched the transcripts and tool calls from all the sessions to the 110 versions of the lens to find out at what point the lead had the counts and why it went on working after the first full pass. Figure 1 gives the final comparison.

![Delivered Galaxy18 18.726 mm f/1.85 optical cross-section, corner star spot comparison against reference, multi-field polychromatic RMS grid, and radial encircled energy curves evaluated in OS Optics](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/en/fig1-optics.webp)

*Figure 1. Panel (a) is the section exported from OS Optics for the delivered lens. In (b) we plotted both corner spots to the same scale, with 384 rays launched per bundle at 587 nm for the corner plots. Panel (c) gives RMS and the delivery limits at five field heights and three wavelengths. In (d) EE95 is the radius about the spot centroid enclosing 95% of the arriving rays.*

---

## 2. Task Setup and System Architecture

### 2.1 Design Task and Computational Stack

We ran [OS Optics Agent](https://github.com/JunLin615/os-optics-agent) on December 24, 2026 starting with an empty workspace. Both autonomous design and unattended execution were on. For deciding which trials to run we used DeepSeek V4.1 Flash 1214 in every session, with reasoning at High. The optical calculations and file keeping were done with the open-source tools below.

We timed 2 hours, 57 minutes, and 36 seconds from start to finish with zero further prompts. That includes the time spent looking up comparable lenses, estimating the weight and getting independent reviews of the optics.

The lead allowed 145 mm for the length of the phone and took the 500 mL of water as a weight allowance of 500 g for the whole lens. For the faint stars it aimed at about f/1.8. For the tails it saved the sensor coordinates ray by ray at five points out along the full-frame half-diagonal and at three wavelengths at each point.

The search in [OS Optics Lens](https://github.com/JunLin615/os-optics-lens) was by format, aperture and focal length. With the [nominal 18 mm retrofocus mirrorless prescription](https://opensci-optics.com/en/lenses/yutong-18mm-f2-mirrorless/) the lead selected we had clear apertures and glass types right down the lens as well as curvatures and spacings. From [OS Optics](https://github.com/JunLin615/os-optics) we got the effective focal length (EFL) and spots and could also get at the intercepts surface by surface. [OS Optics Kit](https://github.com/JunLin615/os-optics-kit) kept the simulation files with the corresponding revisions in a tree.

We got 18.726 mm on tracing the nominal 18 mm lens. The lead saved that one as it stood and scaled a copy uniformly to 18.000 mm. Both were still under consideration quite late in the run.

### 2.2 FAREMA Task Delegation and Independent Review

With [FAREMA](https://github.com/JunLin615/os-optics-agent/issues/12) the lead kept track of the brief and the lens as a whole. We wanted the glass accounted for the same way each time the prescription changed, so for sizing the lead went back to the same session each time. For the two optical reviews it started fresh sessions. Neither reviewer could read the team's notes until it had turned in an audit of the node it was given.

At about 44 minutes we find the lead checking on the first multivariable run and looking over a 15.5 mm wide angle with 10 elements. Sizing had two jobs out by then, one child session on glass densities and another on commercial lenses. The latter split the work on Panasonic, Sony, Sigma, Samyang, Zeiss and Viltrox three ways by vendor.

At one point we had seven of the nine sessions running together. We counted 915 model steps for 1,163 tool calls (329 and 381 respectively for the lead). A step can account for several calls and we often get a batch of lenses back from one call. Kit had 110 nodes on the same time line, 107 simulations, two parameter studies and one delivery snapshot (Figure 2).

![Timeline of nine FAREMA sessions, corner RMS across 110 design nodes vs unified limits, context input size for lead and reviewer sessions, and yield across seven optimization sweeps](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/en/fig2-process.webp)

*Figure 2. In (a) the 11 work turns span four levels of delegation. Green dashes join the three turns of the sizing session across the intervening gaps. In (b) ticks mark all 110 nodes and dots mark those with corner RMS readings. Bars give the original scores and the scores under delivery limits for 24 complete 15-check runs. Panel (c) gives input tokens per request for the lead and reviewers and marks the lead's Python work. In (d) we give feasible trial counts and reductions in corner RMS for seven sweeps.*

### 2.3 Trace Reconstruction and Comparative Methodology

Step numbers in what follows are request numbers in the lead session. For node numbers we use the numbers Kit assigned the saved files. We sorted the messages and both sides of each tool call from all nine sessions by time and put the journal, nodes and reviews in the same list.

For overlapping jobs we went by what had come back by the time the lead made the next call or a reviewer turned in a report. We had two drafts per review and could pick out the points raised only on reading the journal.

We filed the spot readings by field height and wavelength separately from the limits in use on each run. For the stop comparisons we paired rays by launch index and pupil coordinates on traces at the same scale with the same source setup and pupil grid. We did this after the run. The rankings and the second set of scores under common limits are ours as well.

---

## 3. Delivered Design and Optical Performance

### 3.1 Full-Field Image Quality and Geometric Throughput

We kept the reference retrofocus layout, 14 elements in 12 groups, at 18.726 mm EFL and nominal f/1.85. In Figure 1a the cemented doublets L7 and L8 follow the main stop (`STOP`). L13 is the sensor cover glass. We traced stars at infinity over a 36 × 24 mm frame, sampling 0, 0.5, 0.8, 0.9 and 1.0 of the half-diagonal at 486, 587 and 656 nm.

Here are the Figure 1c numbers in µm (reference → delivered). Same focal length, glass catalog and curvatures throughout. RMS uses distance from the spot centroid, squared, so a few strays a long way out can move it quite a bit.

| Normalized Image Height | 486 nm | 587 nm | 656 nm |
| :--- | ---: | ---: | ---: |
| Center (0.0) | 3.48 → 3.48 | 3.14 → 3.14 | 3.96 → 3.96 |
| 0.5 | 1.89 → 1.89 | 2.69 → 2.69 | 2.95 → 2.88 |
| 0.8 | 3.06 → 2.49 | 2.55 → 2.16 | 3.08 → 2.82 |
| 0.9 | 8.37 → 4.72 | **6.71 → 3.89** | 7.16 → 4.21 |
| Extreme Corner (1.0) | 27.13 → 7.89 | **23.96 → 7.10** | 22.91 → 6.72 |

Look at the 587 nm column. Nothing happens in the center. At 0.9 we gain about 42%, enough to get below 6 µm. In the corner the RMS goes from 23.96 µm to 7.10 µm and the farthest ray from 147.3 µm to 25.5 µm. The reference values are 3.4× and 5.8× as large, respectively.

You can see where most of that came from in Figure 1d. The radius enclosing half the light (EE50) goes from 10.01 µm to 6.20 µm. Go out to EE95 and it's 51.47 µm to 10.51 µm. We cut off a lot of tail.

Both curves eventually reach 100% by construction. To see how much light we lost, count arrivals out of the same 384 launches.

| 587 nm, 384 Rays Launched per Bundle | Reference Prescription | First Review (Node 51) | Delivered Design (Node 107/109) |
| :--- | ---: | ---: | ---: |
| Center Rays Reaching Sensor | 312 | 288 | **312** |
| Corner Rays Reaching Sensor | 303 | 265 | **267** |
| Corner Rays ≤ 20 µm from Centroid | 275 | 257 | **263** |
| Corner Rays > 20 µm from Centroid | 28 | 8 | **4** |

On axis the front elements already cost us 72 rays, leaving 312/384 in the equal-weight trace. All 312 survivors clear the new L8 stop. That works out to f/2.05 for geometric throughput in either version.

In the corner we get 267/384, or 88.1% of the reference count (about 0.18 stop down). Draw a 20 µm circle about each spot's own centroid and the ratio inside is 263/275, or 95.6%. Outside it the count drops from 28 to 4. That drop accounts for two-thirds of the missing corner rays.

### 3.2 Mechanical Envelope and Mass Budget

Most of the weight is hardware. The sizing session integrated the gap between each pair of glass profiles in annuli and looked up density by glass code. All 14 elements came to 128.9 g. The barrel, retainers, mount and manual helicoid add 219.8 g. That's 348.7 g for manual focus or an estimated 394.9 g with autofocus actuators and electronics.

From front bezel to mount flange we get 94.6 mm. Autofocus leaves about 105 g to spare under 500 g. Even allowing for a brass helicoid, extra edge margins and the autofocus module we got 452.9 g in the heaviest model. Figures 5b and 5c compare scales and seven commercial wide primes.

### 3.3 Two Distinct Changes Behind Identical 15/15 Pass Scores

Five field heights times three wavelengths gives the dashboard its 15 checks. Here's what we'd have missed if we'd just logged the three scores of `15/15`.

| Engineering Node | Passed Under Contemporary Limits | Passed Under Delivery Limits | Design and Acceptance State |
| :--- | ---: | ---: | :--- |
| Node 51 · First Review | 15/15 | 14/15 | Stop at L7; center 656 nm = 4.12 µm |
| Node 107 · Second Review | 15/15 | 15/15 | Stop moved to L8; center 656 nm = 3.96 µm |
| Node 109 · Delivery Check | 15/15 | 15/15 | Identical optics to Node 107; 6 limits updated |

From Node 51 to Node 107 all 15 limits stayed put. At 587 nm we got 24 axial rays back and corner RMS went from 7.95 µm to 7.10 µm. Both scored `15/15`.

We could have copied all 15 readings from Node 107 into Node 109. Same prescription, same pupil grid. The team tightened three limits and loosened three, leaving nine alone.

So why was the lead still looking for somewhere else to put the stop after Node 51? The first hint of trouble with scoring goes back to setting up the source.

---

## 4. Physical Diagnosis and Solver Strategy Pivot

### 4.1 Separating Aiming Error from Optical Aberration

On the scaled 18.000 mm lens the first check came back 12/15. All three misses were in the corner. At 587 nm the jump from 0.9 field to the corner was 6.94 µm to 72.23 µm.

At step 77 the lead told the user it had found the main culprit. The corner chief ray missed the stop center by ~1.4 mm. Here's what happened when it tried adjusting the aim with 96 rays.

| Test Configuration | Stop Aiming Offset | Rays Reaching Sensor | Corner RMS |
| :--- | ---: | ---: | ---: |
| First Adjustment | 3.419 mm | 57 rays | 66.87 µm |
| Reverse Adjustment | 0.016 mm | 65 rays | 78.40 µm |

The smaller spot came from aiming even farther off. Reverse the adjustment and the chief ray goes almost dead center. Now 8 more rays get through and RMS gets worse.

The lead went with the larger spot. We needed the intercept at the stop to check aim. With that fixed there was still plenty of real aberration left to work on.

### 4.2 Diminishing Returns and Feasibility Walls in Surface Optimization

The optimizer pretty much stuck there. With 38 curvatures and axial spacings free on the 18.000 mm branch, 157 trials got the best feasible corner RMS from 76.89 µm to 76.75 µm. At step 146 the lead shelved it and saved the prescription and traces.

Back at 18.726 mm it tried higher orders on the aspheres and thin corrector plates as well as curvatures and gaps. Counting both scales we found 442 evaluations in seven sweeps (Figure 2d).

On the native aspheres 69 of 72 trials were feasible but RMS only budged from 26.33 µm to 25.22 µm. The corrector had the opposite problem. Across three sweeps just 17 of 152 trials were feasible. We were still nowhere near 8 µm.

### 4.3 Beam Spatial Separation in the Rear Groups

Step 218 is where the search changed. The lead checked how high the corner chief ray ran above the axis. At the back of L7 it was 4.84 mm up. By the back of L9 it was 7.55 mm up.

That gives you room to slip in a stop and catch some of the coma without getting in the way of the axial beam. The lead tried several openings behind L7 right away. Within two steps it was reporting axial ray count next to axial RMS. From here on it varied which surface carried the stop and the clear radius there.

This is an old trick with fast retrofocus wides. Olympus describes clipping oblique coma rays clear of the axial beam in a 1980 patent ([US4210388A](https://patents.google.com/patent/US4210388A/en)). The [OpticStudio documentation](https://ansyshelp.ansys.com/public/Views/Secured/Zemax/v26101/en/OpticStudio_User_Guide/OpticStudio_Help/topics/Vignetting_Factors.html) covers the illumination cost of using vignetting to clean up a spot.

The second reviewer put the corner problem down to residual oblique coma and field curvature near the pupil rim. We used the surface intercepts to see what the stops actually clipped.

---

## 5. Rear-Group Vignetting: Sharpness vs. Throughput Trade-Off

### 5.1 Stop Location and Axial Throughput

We got our first `15/15` at 1 hour, 27 minutes, and 44 seconds. Node 37 had a 10.5 mm radius behind L7. Its 11.03 µm corner RMS at 587 nm passed the sweep's 12 µm cutoff. The journal said 8 µm, though. Closing down to 10.0 mm got it to 7.95 µm.

Axial RMS barely changed (3.14 µm to 3.17 µm). Where did the 24 missing axial rays go? The `15/15` gave no clue. The lead sent Node 51 for review and kept looking downstream for a place to fit the whole beam.

![Beam footprints at L7 and L8 rear surfaces, Pareto frontier of corner RMS vs arriving rays, and pupil-ring and image-plane maps of the 10 rays exchanged between L7 and L8 stops](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/en/fig3-selection.webp)

*Figure 3. In (a) and (b) we traced the reference axial and corner bundles to L7-S4 and L8-S4. Dashed circles mark stops and diamonds mark clipped rays. Panel (c) zooms in on the 8 µm cutoff in the RMS vs. throughput plot. For the 10 rays that switched status between Node 51 and Node 107, (d) shows pupil rings at left and intercepts relative to the common chief ray at right.*

The axial footprint at `L7-S4` reaches 10.08 mm. A 10.0 mm hole clips it. One group back at `L8-S4` it only reaches 7.70 mm, while the corner chief ray has moved out from 4.84 mm to 6.66 mm. Now we can pass 100% on axis and still trim the corner.

### 5.2 Selecting Among Seven Aperture Candidates

At step 263 the lead tried 8.5, 9.0, 9.5 and 10.0 mm behind L8 over the full field. All four scored `15/15`. Best RMS was 6.44 µm at 9.5 mm. Step 266 went looking for more light at 10.5, 11.0 and 11.5 mm. At step 267 the lead sent 10.5 mm for second review.

All seven passed 312 axial rays. We went back and sorted the sweep a few ways to see what decided it.

Sort by corner RMS and you get 9.5 mm (6.44 µm, 236 rays). Ask for the most corner rays under the sweep's 12 µm limit and you get 11.0 mm (280 rays, 9.88 µm RMS). Put the journal's 8 µm limit back in and the most you can get is 267 rays at 10.5 mm (7.10 µm RMS).

That third rule reproduces the choice. The delivery note even prices out the next stop down in Figure 3c. Going to 10.0 mm costs 21 corner rays to shave off 0.55 µm of RMS for a 0.5 mm change in radius.

### 5.3 Ray-by-Ray Pairing Across Stop Locations

We matched launch indices and pupil coordinates across the reference and both reviews. Every one of the 267 corner rays left in the final trace hits exactly where it did in the reference. Nothing moved closer to the center in Figure 1b. We just left rays out.

From Node 51 (L7) to Node 107 (L8) we gained 24 on axis and a net +2 in the corner. That +2 hides a swap. The stops shared 261 corner rays and disagreed on 10.

| Status After Moving Stop L7 → L8 | Pupil Ring Index | Delta per Ring | Distance from Chief Ray |
| :--- | :--- | ---: | ---: |
| Passed by L7 only (blocked by L8) | Rings 7, 8 | −2 each | 28.0–31.6 µm |
| Passed by L8 only (admitted by L8) | Rings 12, 13, 14 | +2 each | 1.9–3.7 µm |

We number rings from 0 inside to 15 outside. In Figure 3d the 6 rays we picked up came from farther out in the pupil but landed just 1.9–3.7 µm from the chief ray. The 4 we dropped came from farther in and drew the tail 28–32 µm out. For this oblique beam you need azimuth too. You get both coordinates at the surface.

There's a denominator trap here. Corner over center gives `265 / 288 = 92.0%` for Node 51 and `267 / 312 = 85.6%` for Node 107. Node 51 looks better because it clips the center. Node 107 actually passes more at both fields.

### 5.4 Image-Plane Distribution of Incrementally Admitted Rays

Next we left the stop at `L8-S4` and plotted the extra rays as we opened it up (Figure 4).

![Seven L8 aperture candidates under three selection rules, image-plane scatter of baseline vs newly admitted rays, radial distance distributions, and cumulative ray gains inside fixed core radii](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/en/fig4-decision.webp)

*Figure 4. Panel (a) scores all seven L8-S4 radii under sweep and delivery limits. In (b) we overlaid the 9.5 mm trace and the additions at 10.5 mm and 11.0 mm. Panel (c) gives each added ray's distance from the chief ray and (d) counts additions inside circles about it. We used 384 equal-weight rays at 587 nm in the extreme corner.*

All seven traces have the same chief-ray intercept. Anything that cleared a smaller hole stays put in every larger one, so we could just subtract the lists.

Going from 9.5 to 10.5 mm bought 31 corner rays (+13.1%). Median distance was 8.22 µm. The farthest was 23.00 µm out. From 10.5 to 11.0 mm we got 13 more with a median of 30.21 µm. Even the nearest was 23.63 µm out, past the entire previous batch.

We tried drawing the core at 10, 15 and 20 µm. The change from 9.5 to 10.5 mm added 18, 26 and 29 rays inside those circles. For 10.5 to 11.0 mm we counted 0 in every circle.

---

## 6. Independent Review and Cross-Stage Re-Evaluation

### 6.1 Parallel Search and Two-Stage Review

At submission of Node 51 the lead had ~500k input tokens per request, including its own arguments for accepting the design. Reviewer 1 had 7,048 on the first request. FAREMA supplied the prompt, the node and the raw results and held back the journal until the initial verdict was on file.

On a different pupil grid Reviewer 1 obtained 8.13 µm corner RMS against 7.95 µm on the project grid. The initial report also queried the use of 18.726 mm for the specified "18 mm".

In the progress note at step 263 the lead attributed the choice of L8 to the reviewer. We get a different order from the call log. Call `G00-C314` started the L8–L11 sweep ~6 seconds before Reviewer 1 filed the first report. On reading the journal the reviewer picked up the new Node 71 and asked for a full-field check at three wavelengths followed by another review. The lead ran the check on completion of the sweep.

We could trace 2 discrepancies to entries in the journal from the reviewer's annotations. Neither was evident from the project JSON alone. At 587 nm the general limit was 8 µm across the field, with a separate entry reading "≤ 6 µm from 0.9 field onward". Taken through to the corner this would rule out Node 51 at 7.95 µm. The focal length tolerance entered at step 96 (18.0 ± 0.1 mm) likewise excluded the 18.726 mm prescription.

### 6.2 Cross-Stage Comparison of the Focal-Length Branches

At step 265 the lead retrieved `D1.json` from Kit, 119 steps after setting aside the 18.000 mm prescription at step 146. With the curvatures left where the search had stalled it took only a short sweep to try seven stop radii behind L7 and L8.

For L8 we could pair three radii across the two quick sweeps (8.5, 9.5 and 10.5 mm). Each corner bundle had 96 rays at 587 nm at the full-frame field angle for the lens in question. Opening up from 8.5 to 10.5 mm on the 18.000 mm lens took RMS from 38.03 µm to 74.48 µm. At 18.726 mm all three readings were below 7.2 µm. For the 10.5 mm radius alone the ratio works out to 10.4× (74.48 µm vs. 7.16 µm in Figure 5a).

![Head-to-head corner RMS comparison of 18.000 mm vs 18.726 mm branches across matched L8 radii, lens mass breakdown across mechanical configurations, and barrel length vs mass benchmark against seven commercial full-frame wide primes](https://assets.os-optics.org/reports/galaxy18-v3.2/figures/en/fig5-tradeoffs.webp)

*Figure 5. In (a) solid points mark the L8 radii common to both quick sweeps. Panel (b) gives the mass estimate for the scaled prescription and six builds at native scale, with components rounded separately. In (c) we plotted both Galaxy18 focus options and seven commercial full-frame primes against the length and mass limits. The green area extends to 145 mm and 500 g.*

In taking 0.726 mm off the focal length we scaled all the lens dimensions but kept the 36 × 24 mm frame. The corner half-angle then goes from 49.56° to ~50.8° in a region where the aberrations increase rapidly with field. Closing the stop down to 8.0 mm radius still left 34.54 µm RMS at 18.000 mm.

The lead's original allowance of ±0.1 mm amounts to ±0.56%. For comparison we checked the marking tolerance in CIPA's [Digital Camera Specification Guideline DCG-001-2018, §5 (3-a)](https://www.cipa.jp/std/documents/e/DCG-X001-2018_E.pdf#page=15). At 18 mm the ±5% allowance covers 17.1 to 18.9 mm and the reference EFL of 18.726 mm is +4.03% above nominal.

At step 271 the lead entered 18.0–18.8 mm in the journal and specified "18 mm-class" with the actual EFL of 18.726 mm. At the common stop setting the cost in half-field was ~1.2° for about a 10× reduction in corner RMS. The revised entry for 587 nm assigns 6 µm to 0.9 field and 8 µm to the extreme corner.

### 6.3 Cross-Revision Mass Budgeting and Commercial Benchmarks

All three sizing turns in Figure 2a belong to `G01`. The manual focus estimate at step 98 was 318.8 g for 18.000 mm. On returning to 18.726 mm at step 255 we get an increase of 29.9 g (+14.4 g in glass and +15.4 g in mechanics with the mount and fasteners unchanged), giving 348.7 g MF / 394.9 g AF. Moving the stop from L7 to L8 at step 275 left the glass outside diameters and barrel dimensions alone. G01 revised the aperture and throughput notes and carried over both masses.

Of the seven commercial full-frame wides found by the research sessions all were within 145 mm in length and five weighed less than 500 g. In increasing order of mass the lenses plotted with our two estimates in Figure 5c are [Samyang 18 mm F2.8](https://www.lksamyang.com/en/products/72/af-18mm-f28-fe) (145 g), [Zeiss Batis 18 mm F2.8](https://www.zeiss.com/content/dam/media/Download/zeiss_batis_2_8_18_f_technical_data.pdf) (330 g), [Panasonic S 18 mm F1.8](https://latam.connect.panasonic.com/co/en/products/lumix/s-s18) (340 g), [Sony FE 20 mm F1.8 G](https://www.sony.com/electronics/support/lenses-e-mount-lenses/sel20f18g/specifications) (373 g), [Sony FE 14 mm F1.8 GM](https://www.sony.com/electronics/support/lenses-e-mount-lenses/sel14f18gm/specifications) (460 g), [Viltrox 16 mm F1.8 FE](https://viltrox.com/products/viltrox-af-16mm-f1-8-fe) (550 g), and [Sigma 20 mm F1.4 DG DN Art](https://www.sigma-global.com/en/lenses/a022_20_14/) (630 g).

### 6.4 Second Review and Pupil-Sampling Sensitivity

The caption submitted with Node 107 still gave the tail readings for L7 although the stop was now at L8. Reviewer 2 caught the carryover and the lead replaced the readings and added the 486 nm tail data. For the stopped-down 18.000 mm lens the reviewer could find no supporting file in the bundle for the quoted "34–40 µm".

At step 265 we find 34.54 µm at 8.0 mm and 38.03 µm at 8.5 mm. In this case the lead retained the conclusion and supplied the paths to the runs along with the stop radii and sampling density.

At step 297 the lead asked Reviewer 2 to finish on the evidence in hand. Since the stop edge can fall between two sampled pupil rings, the lead ran a separate check at steps 302–307 with closer sampling around the L8 rim.

| Rays Launched per Bundle | 486 nm | 587 nm | 656 nm |
| :--- | ---: | ---: | ---: |
| 384 rays (16 rings × 24) | 7.89 µm | 7.10 µm | 6.72 µm |
| 864 rays (24 rings × 36) | 7.14 µm | 7.06 µm | 6.63 µm |

Increasing the ray count by 2.25× changed corner RMS at 587 nm by 0.04 µm (7.10 → 7.06 µm) and all three wavelengths passed. For Node 109 the lead reverted to 384 rays and tightened the axial limits at 486/587/656 nm from 8/5/8 µm to 4/4/4 µm. At 587 nm the limits were set at 6 µm for 0.9 field and left at 8 µm for the corner, with 12 µm allowed in the corner at 486/656 nm. Kit archived the delivery as Node 110.

---

## 7. Discussion

### 7.1 Decision Division Between General Models and Physics Solvers

Twice in Galaxy18 (source aiming and the L8 sweep) the lead had a smaller RMS spot available than the one it retained. In the aiming trial we needed the chief-ray intercept at the main stop. The adjustment giving the smaller spot put the chief ray farther off center and clipped more of the bundle.

Behind L8 the source was already aimed. From the footprints we could locate a surface clear of the axial beam and then use the absolute count of arriving corner rays to size the opening, subject to 8 µm RMS in the corner.

In [Lopez et al.'s simulation benchmark](https://arxiv.org/html/2609.32918v1#S3.SS5) Bayesian optimization worked well where the signal varied smoothly with alignment error. In the dead zone the signal stayed at zero until the camera was moved upstream. We had numerical feedback through all seven sweeps. What changed the course of the search was plotting the surface intercepts already available in OS Optics after getting little further improvement from changes in curvature.

For a solver interface we would include the launch count, arrival count and number intercepted at each surface with every RMS radius. Where the loop can vary clear apertures, a fall in RMS alone gives no indication of how much light was lost in obtaining it.

### 7.2 Heterogeneous History Needs Under FAREMA

Input to the lead grew from 13,605 tokens per request to a peak of 602,520 (Figure 2c). When Reviewer 1 and Reviewer 2 started the lead had 500,326 and 537,219 respectively, against 7,048 for each reviewer. The amount of earlier work we needed to recover varied with the calculation.

| Task Type | Reused Context / Artifacts | Impact on Subsequent Decisions |
| :--- | :--- | :--- |
| Mechanical Mass Budgeting | Prior material sources, volume integration code, BOM inside one resumed session | Recomputed cleanly on focal-length rescaling; reused directly when only stop location moved |
| Re-Evaluating Paused Branches | Archived lens prescriptions, glasses, and source configs in Kit's version tree | Enabled matched-condition comparison of 18.000 vs. 18.726 mm 119 steps later |
| Independent Optical Review | Target node + original prompt first; team journal loaded only in stage two | Caught sampling drift before auditing specification consistency |

Resuming the mass calculation saved a repeat search for glass densities. For an independent reading of the optics it helped to withhold the journal initially, though we still needed the files to resolve the two points raised by Reviewer 2. The L7 caption was out of date whereas the step 265 traces supported the "34–40 µm" estimate.

We counted 137 steps in which the lead wrote Python, under 126 distinct filenames. [FAREMA's architecture](https://github.com/JunLin615/os-optics-agent/issues/12) already allows a separate session to do the calculations as in the sizing work. On another run we would put the optimization loops in such a session and leave comparison of the saved candidates and raw ray records to the lead.

### 7.3 Units of Comparison for Long-Horizon Engineering

Nearly 90 minutes elapsed between the first `15/15` at Node 37 and delivery at Node 110. Stopping at the first full pass would have saved that time and left the corner outside the limit in the journal.

Of the 24 complete sets of 15 checks in Figure 2b, 19 passed under the limits current at the time and 9 under the delivery limits. Each of the 10 reversals came down to a single reading, 7 on axis at 656 nm and 3 in the corner at 587 nm.

For comparisons between runs we would retain the next best candidate along with the selected prescription and the readings available to the lead at selection. With both records we can make the following comparisons.

| Controlled Comparison | What Becomes Identifiable | Galaxy18 Example |
| :--- | :--- | :--- |
| Same candidates, changed selection rule | Which requirement altered the winner | Min corner RMS picks 9.5 mm; adding throughput picks 10.5 mm |
| Same acceptance limits, changed optics | True engineering gain across iterations | Both review nodes score 15/15; Node 107 restores 24 axial rays |
| Same optics & readings, changed limits | Specification revisions post-review | 6 limits revised while keeping the decisive 8 µm corner limit fixed |
| Same new method applied to paused branch | Whether an earlier rejection still holds | Step 265 tests L8 stops on step-146 paused 18.000 mm branch |

---

## 8. Conclusion

From one prompt OS Optics Agent running on DeepSeek V4.1 Flash produced an independently reviewed 18 mm-class full-frame prescription. We estimate 94.6 mm overall length and about 349 g with manual focus. At 587 nm the corner RMS radius fell from 23.96 µm to 7.10 µm with 88.1% of the reference corner rays and 100% of the reference axial rays reaching the sensor.

The clear radius to specify behind L8 is 10.5 mm. At this surface the whole axial bundle clears the stop. The minimum RMS setting of 9.5 mm would cost 29 rays inside a 20 µm circle about the corner chief ray in the saved trace. At 11.0 mm we count no further arrivals in that circle and RMS exceeds 8 µm.

For the focal length comparison raised in review we needed the scaled prescription itself. The earlier curvature trials gave no measure of its response to a rear stop. With the prescription still in Kit the lead could repeat the stop sweep at the shorter focal length.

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
