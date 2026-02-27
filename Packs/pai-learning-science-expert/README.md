---
name: pai-learning-science-expert
pack-id: pai-learning-science-expert
version: "1.0.0"
author: Dale Pike
type: skill
platform: agnostic
tier: Production
license: MIT
description: >
  Learning science reference library with progressive disclosure.
  Provides evidence-based recommendations synthesized from How People Learn II,
  practitioner frameworks, and global education research.
prerequisites: []
---

# pai-learning-science-expert

A skill that provides expertise in learning science, synthesizing research from *How People Learn II* (2018), practitioner frameworks, and evidence-based instructional design principles.

## What It Does

Enables your AI agent to act as a learning science consultant, providing:

- Evidence-based recommendations for instructional design
- Pedagogical reviews of courses, curricula, and learning materials
- Guidance on integrating AI into learning contexts
- Research-grounded answers to learning science questions

## Usage Examples

```
"Review this course syllabus for alignment with learning science principles"

"What does research say about spaced practice vs. massed practice?"

"How should I design assessments that promote learning, not just measure it?"

"What are the key principles for supporting transfer of learning?"
```

## Architecture

Three-layer progressive disclosure:

1. **Always loaded:** SKILL.md (~500 words) - entry point with routing logic
2. **On demand:** Domain files loaded based on query keywords (11 topics)
3. **Deep dive:** Source chapter summaries for detailed research questions

### Reference Library

| Layer | Content | Files |
|-------|---------|-------|
| Core Principles | Synthesized cross-cutting principles | 1 file |
| Domains | Topic-specific evidence summaries | 11 files |
| HPL II Chapters | Chapter-by-chapter source summaries | 9 files |
| Practitioner Frameworks | Applied research translations | 4 files |
| Global Frameworks | OECD, UNESCO perspectives | 2 files |
| Assets | Review templates, checklists, guides | 3 files |

### Nine Principle Categories

1. Prior Knowledge & Transfer
2. Memory & Retention
3. Motivation & Identity
4. Metacognition & Self-Regulation
5. Cognitive Load & Scaffolding
6. Feedback & Assessment
7. Social & Collaborative Learning
8. Cultural Context & Equity
9. Technology & AI Integration

## Prerequisites

No external dependencies. The skill is a self-contained reference library.

## Sources

- **How People Learn II** (National Academies, 2018)
- **The Learning Scientists** - Six Strategies for Effective Learning
- **RetrievalPractice.org** - Evidence-based practice guides
- **Deans for Impact** - The Science of Learning
- **OECD** - The Nature of Learning
- **UNESCO** - Reimagining Our Futures Together

## License

MIT
