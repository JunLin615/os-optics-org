---
title: Using AI Coding Agents for Optical Design with OS Optics
description: How Claude Code, Cursor, OpenAI Codex, DeepSeek Harness, and Gemini CLI run parallel lens optimization and 3D bench checks in OS Optics.
section: docs
publishedAt: 2026-12-19
sidebar:
  label: AI Coding Agents
  order: 3
---

Desktop optical CAD packages were built around interactive GUI dialogs, proprietary binary files, and per-seat license dongles. That architecture creates friction whenever an engineer wants an AI coding agent to explore competing optical topologies in parallel. **OS Optics** (`os-optics`) was designed from the ground up as a local, stateless, JSON-native Python engine that general-purpose agents can drive directly from the command line.

## Why Stateless Architecture Matters for Agentic Optics

1. **Unconstrained parallel branching**: Because the core solver has no GUI process, no seat locks, and no hidden global session state, an agent harness can spawn multiple worker processes on a single workstation to test competing architectures—for example, comparing a Modified Double-Gauss, an Ernostar, and a Sonnar in parallel—without crashing license servers or fighting over window focus.
2. **Self-describing schemas**: Rather than guessing undocumented macros, an agent can query `os-optics capabilities` and `os-optics schema` to discover exact JSON input contracts, physical models, and output metric keys.
3. **Explicit physical validity bounds**: Silent extrapolation is the primary failure mode when LLMs drive numerical physics engines. Every metric reported by `os-optics` carries an explicit `value_basis` (`MODEL`, `LOWER_BOUND`, `UPPER_BOUND`, or `ESTIMATE`), and targets that exceed model assumptions are flagged `INDETERMINATE` or `OUT_OF_MODEL_SCOPE` rather than quietly returning a false pass.
4. **Auditable run provenance**: Every evaluation records canonical JSON payloads and SHA-256 input hashes, so an agent—or a human engineer reviewing the agent's pull request—can verify that a reported MTF curve corresponds bit-for-bit to a specific glass prescription.

## Compatible Coding Agents and Harnesses

Because OS Optics exposes standard CLI commands and a pure-Python API, it works seamlessly across vendor-neutral coding agents and LLM workflows:

- **Claude Code** and **Cursor** — Interactive local engineering loops combining prescription edits, `EvaluationSession` sweeps, and plot inspection.
- **OpenAI Codex** and **ChatGPT** — Scripted batch evaluation, tolerance post-processing, and `.zmx`/`.seq` format conversion.
- **DeepSeek Harness** and **Gemini CLI** — Multi-worker headless exploration across large optical prescription spaces and automated benchmark verification.
- **Windsurf**, **Cline**, and **WorkBuddy** — Editor-integrated optical debugging and glass-catalog substitution checks.

## Recommended Agent Loop Pattern

A reliable autonomous optical design loop in `os-optics` follows four deterministic stages:

1. **Select realistic starting baselines**: Start from verified prescriptions (such as those documented in the [OS Optics Patent Benchmarks](/patents/) or your own imported `.zmx`/`.seq` files) and lock real catalog glasses from the 1,244-material offline database.
2. **Branch topologies in parallel**: Have the agent explore 3–5 distinct architectures concurrently using `ParametricSession` / `EvaluationSession`, logging nominal MTF, RMS spot radius, distortion, and total track to JSON.
3. **Filter on manufacturing tolerances, not nominal MTF alone**: Run Monte Carlo perturbation trials early so overly sensitive high-curvature designs are eliminated before late-stage polishing. See our [85 mm All-Spherical 512-Seed Benchmark](/challenges/85mm-all-spherical-portrait-benchmark/) for a worked example where an 8-element Sonnar outperformed 9- and 12-element branches on tolerance tails.
4. **Export and verify**: Export the surviving coaxial design via `os-optics project export-prescription` and confirm clean read-back before handing the prescription to optomechanical review.
