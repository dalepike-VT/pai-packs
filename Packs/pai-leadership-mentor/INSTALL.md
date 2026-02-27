# pai-leadership-mentor - Installation Guide

## Prerequisites

No external dependencies. This is a self-contained coaching skill.

## Universal Installation

The `src/skills/LeadershipMentor/` directory mirrors the installed skill directory.

### Step 1: Identify your skills directory

| AI Tool | Default Skills Directory |
|---------|------------------------|
| Claude Code | `~/.claude/skills/` |
| OpenCode | `~/.opencode/skills/` |
| Other | Check your tool's documentation |

### Step 2: Copy skill files

```bash
SKILLS_DIR="$HOME/.claude/skills"  # Adjust for your AI tool

cp -r src/skills/LeadershipMentor/ "$SKILLS_DIR/LeadershipMentor/"
```

### Step 3: Verify installation

```bash
ls "$SKILLS_DIR/LeadershipMentor/SKILL.md"
ls "$SKILLS_DIR/LeadershipMentor/knowledge-base.md"
```

## Installed Layout

```
<skills-dir>/LeadershipMentor/
├── SKILL.md
├── knowledge-base.md
└── examples/
    └── coaching-session.md
```

## Harness-Specific Notes

### Claude Code

Claude Code auto-discovers `SKILL.md` files. The skill activates when you discuss leadership challenges, team dynamics, influence, or change management.

### OpenCode

Register the skill directory in your OpenCode configuration.

## Uninstall

```bash
rm -rf "$SKILLS_DIR/LeadershipMentor"
```
