---
name: pai-board-capture
pack-id: pai-board-capture
version: "1.0.0"
author: Dale Pike
type: skill
platform: agnostic
tier: Production
license: MIT
description: >
  Multi-pass whiteboard photo extraction via Claude Vision.
  Takes a photo of a physical whiteboard and produces raw transcription,
  structured summary, recreated diagrams (Mermaid + Excalidraw), and follow-up actions.
prerequisites:
  - bun
  - claude-cli
optional:
  - imagemagick
  - sips (macOS)
---

# pai-board-capture

Whiteboard-to-structured-content pipeline using Claude Vision. Takes a photo of a physical whiteboard and produces a multi-format output package: raw transcription, structured summary, recreated diagrams (Mermaid + Excalidraw), and follow-up actions.

## What It Does

BoardCapture runs a 3-pass Claude Vision pipeline (or single-pass in quick mode) on whiteboard photos:

1. **Pass 1 - Faithful Extraction**: Exhaustive literal capture of all text, shapes, arrows, and spatial relationships
2. **Pass 2 - Structural Analysis**: Identifies hierarchy, classifies content (action items, decisions, questions), determines diagram types
3. **Pass 3 - Package Generation**: Produces the complete multi-format output package

### Output

Each run creates a timestamped directory with:

| File | Contents |
|------|----------|
| `raw-extraction.md` | Verbatim transcription preserving spatial context |
| `structured-summary.md` | Reorganized with hierarchy, tables, action items |
| `diagrams/*.mmd` | Mermaid files for structured diagrams |
| `diagrams/*.excalidraw` | Excalidraw JSON for freeform layouts |
| `follow-up.md` | Priority actions, open questions, next steps |

## Usage

```bash
# Full 3-pass pipeline
bun Tools/BoardCapture.ts <image-path>

# Specify output directory
bun Tools/BoardCapture.ts photo.jpg --output ./meeting-notes/

# Enhance image before processing (auto-orient, contrast, glare reduction)
bun Tools/BoardCapture.ts photo.jpg --enhance

# Quick single-pass mode for simple boards
bun Tools/BoardCapture.ts photo.jpg --quick
```

| Flag | Description |
|------|-------------|
| `--output <dir>` | Output directory (default: `./boardcapture-<timestamp>/`) |
| `--enhance` | Preprocess image with ImageMagick |
| `--quick` | Single-pass mode, faster but less detailed |
| `--help` | Show help |

Supported formats: JPEG, PNG, HEIC, WEBP. HEIC auto-converts via sips (macOS).

## Prerequisites

- [Bun](https://bun.sh) runtime
- An AI CLI tool with a `claude` command (Claude Code CLI) or equivalent

### Optional

- **ImageMagick** - Image enhancement and downscaling for large files (`--enhance` flag)
- **sips** - HEIC to JPEG conversion (macOS native, pre-installed)

## Dependencies

Zero npm dependencies. Uses only Node built-ins (`node:fs`, `node:path`, `node:child_process`) and a bundled `Inference.ts` wrapper that calls the `claude` CLI in `--print` mode.

## Examples

See the `src/skills/BoardCapture/examples/` directory for real output from test runs:

- `examples/full-pipeline/` - Complete 3-pass output with Mermaid and Excalidraw diagrams
- `examples/quick-mode/` - Single-pass quick mode output

## License

MIT
