---
name: BoardCapture
description: Extract structured content from whiteboard photos using a multi-pass Claude Vision pipeline. Produces raw transcription, structured summaries, recreated diagrams, and follow-up materials. USE WHEN user says "capture whiteboard", "process whiteboard", "boardcapture", "extract from whiteboard photo", or "digitize whiteboard".
---

# BoardCapture

Captures physical whiteboard content and transforms it into structured, reusable outputs.

## Triggers

- "capture whiteboard", "process whiteboard", "boardcapture"
- "extract from whiteboard photo", "digitize whiteboard"

## Usage

```bash
# Basic capture (from skill install location)
bun ~/.claude/skills/BoardCapture/Tools/BoardCapture.ts photo.jpg

# Specify output directory
bun ~/.claude/skills/BoardCapture/Tools/BoardCapture.ts photo.jpg --output ./meeting-notes/

# Enhance image before processing (requires imagemagick)
bun ~/.claude/skills/BoardCapture/Tools/BoardCapture.ts photo.jpg --enhance

# Quick single-pass mode for simple boards
bun ~/.claude/skills/BoardCapture/Tools/BoardCapture.ts photo.jpg --quick
```

## Output

Creates a timestamped directory with:

| File | Contents |
|------|----------|
| `raw-extraction.md` | Verbatim transcription preserving spatial context |
| `structured-summary.md` | Reorganized with hierarchy, tables, action items |
| `diagrams/*.mmd` | Mermaid files for structured diagrams |
| `diagrams/*.excalidraw` | Excalidraw JSON for freeform layouts |
| `follow-up.md` | Action items, open questions, suggested next steps |

## Pipeline

Three-pass Claude Vision pipeline:

1. **Pass 1 - Faithful Extraction** (smart): Exhaustive literal capture of all content
2. **Pass 2 - Structural Analysis** (smart): Identifies hierarchy, connections, diagram types
3. **Pass 3 - Package Generation** (smart): Produces the multi-format output package

Quick mode (`--quick`) collapses to a single smart-tier pass.

## Supported Formats

JPEG, PNG, HEIC, WEBP. HEIC auto-converts via sips (macOS native).

## Dependencies

- Bun runtime
- Claude Code CLI (`claude` command)
- Optional: ImageMagick (for `--enhance`), sips (for HEIC, macOS native)
