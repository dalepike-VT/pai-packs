# pai-hotlist - Installation Guide

## Prerequisites

No external dependencies.

## Universal Installation

The `src/skills/Hotlist/` directory mirrors the installed skill directory.

### Step 1: Identify your skills directory

| AI Tool | Default Skills Directory |
|---------|------------------------|
| Claude Code | `~/.claude/skills/` |
| OpenCode | `~/.opencode/skills/` |
| Other | Check your tool's documentation |

### Step 2: Copy skill files

```bash
SKILLS_DIR="$HOME/.claude/skills"  # Adjust for your AI tool

cp -r src/skills/Hotlist/ "$SKILLS_DIR/Hotlist/"
```

### Step 3: Create your hotlist file

Copy the template to your preferred location:

```bash
cp "$SKILLS_DIR/Hotlist/templates/HOTLIST.md" ~/HOTLIST.md
cp "$SKILLS_DIR/Hotlist/templates/HOTLIST-ARCHIVE.md" ~/HOTLIST-ARCHIVE.md
```

Then update SKILL.md with the path to your hotlist file.

### Step 4: Verify

```bash
ls "$SKILLS_DIR/Hotlist/SKILL.md"
ls "$SKILLS_DIR/Hotlist/Workflows/"
```

## Installed Layout

```
<skills-dir>/Hotlist/
├── SKILL.md
├── Workflows/
│   ├── AddItem.md
│   ├── Backfill.md
│   ├── CompleteItem.md
│   ├── EditItem.md
│   └── ViewHotlist.md
├── templates/
│   ├── HOTLIST.md
│   └── HOTLIST-ARCHIVE.md
└── examples/
    ├── hotlist-populated.md
    └── integration-snippet.md
```

## Harness-Specific Notes

### Claude Code

Auto-discovers SKILL.md. Activates when you say "hotlist", "what do I owe", "commitments", or "what's overdue".

### OpenCode

Register the skill directory in your OpenCode configuration.

## Uninstall

```bash
rm -rf "$SKILLS_DIR/Hotlist"
```
