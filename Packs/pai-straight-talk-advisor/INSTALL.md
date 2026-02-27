# pai-straight-talk-advisor - Installation Guide

## Prerequisites

No external dependencies. This is a pure prompt-based agent skill.

## Universal Installation

The `src/skills/StraightTalkAdvisor/` directory contains the skill definition.

### Step 1: Identify your skills directory

| AI Tool | Default Skills Directory |
|---------|------------------------|
| Claude Code | `~/.claude/skills/` |
| OpenCode | `~/.opencode/skills/` |
| Other | Check your tool's documentation |

### Step 2: Copy skill files

```bash
SKILLS_DIR="$HOME/.claude/skills"  # Adjust for your AI tool

cp -r src/skills/StraightTalkAdvisor/ "$SKILLS_DIR/StraightTalkAdvisor/"
```

### Step 3: Verify installation

```bash
ls "$SKILLS_DIR/StraightTalkAdvisor/SKILL.md"
```

## Installed Layout

```
<skills-dir>/StraightTalkAdvisor/
└── SKILL.md
```

## Harness-Specific Notes

### Claude Code

Claude Code auto-discovers `SKILL.md` files. The skill activates when you ask for a review, critique, or straight talk evaluation of any document or plan.

### OpenCode

Register the skill directory in your OpenCode configuration.

## Uninstall

```bash
rm -rf "$SKILLS_DIR/StraightTalkAdvisor"
```
