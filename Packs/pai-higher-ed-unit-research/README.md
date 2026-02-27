---
name: pai-higher-ed-unit-research
pack-id: pai-higher-ed-unit-research
version: "1.0.0"
author: Dale Pike
type: skill
platform: agnostic
tier: Production
license: MIT
description: >
  Research and profile organizational units in higher education.
  Discovers matching units, researches each across 7 structured dimensions,
  and produces comprehensive profiles plus comparative analysis.
prerequisites: []
---

# pai-higher-ed-unit-research

A skill that researches and profiles organizational units within higher education institutions worldwide. Given criteria (e.g., "AI centers at R1 universities"), it discovers matching units, researches each across 7 structured dimensions, and produces comprehensive profiles plus comparative analysis.

## What It Does

Three core workflows:

1. **Single Unit** - Deep profile of one unit. "Profile the Center for Teaching and Learning at Stanford" produces a structured report covering mission, leadership, organizational position, programs, staffing, and more.

2. **Multi Unit** - Discover and compare units across institutions. "Research AI centers at R1 universities" finds matching units, profiles each in parallel, and produces a cross-unit comparative analysis.

3. **Unit Update** - Refresh a previously created profile. Identifies stale sections, re-researches targeted dimensions, and merges updates.

## Research Dimensions

Every unit is profiled across 7 dimensions:

| # | Dimension | What It Covers |
|---|-----------|---------------|
| 1 | Charter/Mission | Founding context, current purpose, strategic alignment |
| 2 | Leadership | Director, governance, leadership team backgrounds |
| 3 | Org Position | Reporting line, unit type, peer units, institutional hierarchy |
| 4 | Services & Programs | What the unit does, for whom, flagship programs |
| 5 | Key Artifacts | Website, annual reports, frameworks, publications |
| 6 | Staffing & Scale | Staff estimates, budget indicators, growth trajectory |
| 7 | External Recognition | Awards, partnerships, conference presence, media |

## Usage Examples

After installation, talk to your AI agent:

- "Profile the Office of Digital Learning at Georgia Tech"
- "Who runs the teaching center at MIT?"
- "Research AI centers at R1 universities - find 10 and compare them"
- "Compare teaching and learning centers across Big Ten schools, deep dive"
- "Update the Stanford CTL profile - check if they have new leadership"

## Depth Modes

| Mode | Speed | Coverage |
|------|-------|----------|
| **Quick** | 2-5 min/unit | Discovery + synthesis. Fast screening. |
| **Standard** | 10-20 min/unit | Full 7-dimension research with QA verification. Default. |
| **Deep** | 20-40 min/unit | Standard + document harvest (PDFs, annual reports). |

## Prerequisites

No external API keys, Python packages, or dependencies required. Uses only WebSearch and WebFetch capabilities built into your AI CLI tool.

## Domain Knowledge

The skill includes built-in knowledge about:

- **Carnegie Classification** - R1/R2/M1/M2/M3/Bac institution types and international equivalents
- **Organizational patterns** - Common reporting lines, unit type taxonomy
- **Source hierarchy** - 8-tier reliability ranking
- **Anti-hallucination** - Strict rules against fabricating names, numbers, or programs

## License

MIT
