---
name: pai-paper-processor
pack-id: pai-paper-processor
version: "1.0.0"
author: Dale Pike
type: skill
platform: agnostic
tier: Functional
license: MIT
description: >
  Academic paper analysis with higher education lens.
  Processes research papers and produces structured summaries focused on
  implications for faculty, academic governance, and institutional AI strategy.
prerequisites:
  - pdftotext (poppler)
optional:
  - pandoc
---

# pai-paper-processor

A skill that analyzes academic papers and produces structured summaries focused on higher education implications, faculty digital fluency, and academic AI governance.

## What It Does

Two workflows:

1. **Process Paper** - Full analysis pipeline. Extracts text from PDF, produces structured summary with methodology assessment, key findings, higher education implications, and connections to existing research positions.

2. **Quick Analysis** - Rapid assessment for screening. Produces a 1-page summary with key takeaway, relevance rating, and recommended action.

## Usage Examples

- "Process this paper" (with a PDF file)
- "Analyze this research for higher ed implications"
- "Quick analysis of this article"

## Higher Education Lens

The skill evaluates papers through a specialized lens that considers:

- Impact on faculty digital fluency and teaching practice
- Implications for academic AI governance
- Relevance to institutional strategy and policy
- Connections to learning science research

## Prerequisites

- **pdftotext** (from poppler) - Required for PDF text extraction
  - macOS: `brew install poppler`
  - Linux: `apt install poppler-utils`
- **pandoc** (optional) - For processing non-PDF formats
  - macOS: `brew install pandoc`

## License

MIT
