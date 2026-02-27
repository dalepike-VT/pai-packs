---
name: higher-ed-professional
description: >
  Curated pack collection for higher education professionals.
  Includes academic paper analysis, organizational research,
  learning science expertise, leadership coaching, and critical review.
packs:
  - pai-paper-processor
  - pai-higher-ed-unit-research
  - pai-learning-science-expert
  - pai-leadership-mentor
  - pai-straight-talk-advisor
---

# Higher Ed Professional Bundle

A curated collection of 5 packs for higher education professionals. Covers the core capabilities needed for academic leadership work: analyzing research, profiling peer institutions, applying learning science, leadership coaching, and getting honest feedback on your work.

## Included Packs

| Pack | Type | What It Does |
|------|------|-------------|
| [pai-paper-processor](../../Packs/pai-paper-processor/) | skill | Analyze academic papers with a higher education lens |
| [pai-higher-ed-unit-research](../../Packs/pai-higher-ed-unit-research/) | skill | Research and profile organizational units across institutions |
| [pai-learning-science-expert](../../Packs/pai-learning-science-expert/) | skill | Evidence-based learning science consulting |
| [pai-leadership-mentor](../../Packs/pai-leadership-mentor/) | skill | Leadership coaching with 30+ MOR frameworks |
| [pai-straight-talk-advisor](../../Packs/pai-straight-talk-advisor/) | agent | Direct, honest review of proposals and plans |

## Prerequisites

- **pdftotext** (from poppler) - Required by paper-processor
  - macOS: `brew install poppler`
  - Linux: `apt install poppler-utils`

All other packs have zero external dependencies.

## Quick Install

```bash
# Run the bundle installer
bun run Bundles/higher-ed-professional/install.ts
```

Or install manually:

```bash
SKILLS_DIR="$HOME/.claude/skills"  # Adjust for your AI tool

cp -r ../../Packs/pai-paper-processor/src/skills/PaperProcessor/ "$SKILLS_DIR/PaperProcessor/"
cp -r ../../Packs/pai-higher-ed-unit-research/src/skills/HigherEdUnitResearch/ "$SKILLS_DIR/HigherEdUnitResearch/"
cp -r ../../Packs/pai-learning-science-expert/src/skills/LearningScience/ "$SKILLS_DIR/LearningScience/"
cp -r ../../Packs/pai-leadership-mentor/src/skills/LeadershipMentor/ "$SKILLS_DIR/LeadershipMentor/"
cp -r ../../Packs/pai-straight-talk-advisor/src/skills/StraightTalkAdvisor/ "$SKILLS_DIR/StraightTalkAdvisor/"
```

## After Installation

Try these to verify:

- "Analyze this paper for higher ed implications" (with a PDF)
- "Profile the teaching center at MIT"
- "What does learning science say about spaced practice?"
- "I'm navigating a difficult team dynamic" (leadership coaching)
- "Review this proposal with straight talk" (critical review)
