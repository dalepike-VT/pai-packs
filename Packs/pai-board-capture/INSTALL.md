# pai-board-capture - Installation Guide

## Prerequisites

```bash
which bun      # Required: Bun runtime
which claude   # Required: Claude Code CLI (or equivalent AI CLI)
which magick   # Optional: ImageMagick (--enhance flag, large file downscaling)
```

Stop if `bun` is missing. Install from https://bun.sh

## Universal Installation

The `src/skills/BoardCapture/` directory mirrors the installed skill directory. Copy it to wherever your AI tool loads skills from.

### Step 1: Identify your skills directory

| AI Tool | Default Skills Directory |
|---------|------------------------|
| Claude Code | `~/.claude/skills/` |
| OpenCode | `~/.opencode/skills/` |
| Other | Check your tool's documentation |

### Step 2: Copy skill files

```bash
SKILLS_DIR="$HOME/.claude/skills"  # Adjust for your AI tool

cp -r src/skills/BoardCapture/ "$SKILLS_DIR/BoardCapture/"
```

### Step 3: Verify installation

```bash
bun "$SKILLS_DIR/BoardCapture/Tools/BoardCapture.ts" --help
```

Expected: prints usage information without error.

## Installed Layout

```
<skills-dir>/BoardCapture/
├── SKILL.md
├── examples/
│   ├── full-pipeline/
│   └── quick-mode/
└── Tools/
    ├── BoardCapture.ts
    ├── Inference.ts
    └── prompts/
        ├── pass1-extraction.md
        ├── pass2-analysis.md
        ├── pass3-generation.md
        └── quick-mode.md
```

## How It Works

BoardCapture uses a bundled `Inference.ts` that calls the `claude` CLI in `--print` mode. No API keys are needed beyond what your AI CLI provides.

## Harness-Specific Notes

### Claude Code

Claude Code auto-discovers `SKILL.md` files in `~/.claude/skills/`. The skill activates when you mention whiteboard photos or board capture.

### OpenCode

Register the skill directory in your OpenCode configuration. Refer to OpenCode documentation for skill discovery settings.

## Uninstall

```bash
rm -rf "$SKILLS_DIR/BoardCapture"
```
