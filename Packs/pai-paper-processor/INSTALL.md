# pai-paper-processor - Installation Guide

## Prerequisites

```bash
which pdftotext    # Required: PDF text extraction (from poppler)
which pandoc       # Optional: Non-PDF format support
```

If `pdftotext` is missing:
- macOS: `brew install poppler`
- Linux: `apt install poppler-utils`

## Universal Installation

The `src/skills/PaperProcessor/` directory mirrors the installed skill directory.

### Step 1: Identify your skills directory

| AI Tool | Default Skills Directory |
|---------|------------------------|
| Claude Code | `~/.claude/skills/` |
| OpenCode | `~/.opencode/skills/` |
| Other | Check your tool's documentation |

### Step 2: Copy skill files

```bash
SKILLS_DIR="$HOME/.claude/skills"  # Adjust for your AI tool

cp -r src/skills/PaperProcessor/ "$SKILLS_DIR/PaperProcessor/"
```

### Step 3: Verify installation

```bash
ls "$SKILLS_DIR/PaperProcessor/SKILL.md"
ls "$SKILLS_DIR/PaperProcessor/Workflows/"
```

## Installed Layout

```
<skills-dir>/PaperProcessor/
├── SKILL.md
├── HigherEdLens.md
└── Workflows/
    ├── ProcessPaper.md
    └── QuickAnalysis.md
```

## Harness-Specific Notes

### Claude Code

Claude Code auto-discovers `SKILL.md` files. The skill activates when you provide a PDF or ask to analyze an academic paper.

### OpenCode

Register the skill directory in your OpenCode configuration.

## Uninstall

```bash
rm -rf "$SKILLS_DIR/PaperProcessor"
```
