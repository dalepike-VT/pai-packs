# pai-profiles - Installation Guide

## Prerequisites

```bash
which bun    # Required: Bun runtime
```

Install from https://bun.sh if missing.

## Installation

pai-profiles is a plugin (CLI tool + companion skill), not a simple skill copy.

### Step 1: Install the CLI

```bash
cd src/
bun install
bun link
```

This makes `pai-profiles` available as a global command.

### Step 2: Install the companion skill (optional)

The companion skill provides in-session reporting. Copy it to your skills directory:

```bash
SKILLS_DIR="$HOME/.claude/skills"  # Adjust for your AI tool

mkdir -p "$SKILLS_DIR/Profiles"
cp src/skills/Profiles/SKILL.md "$SKILLS_DIR/Profiles/SKILL.md"
```

### Step 3: Install the slash command (optional)

```bash
mkdir -p "$HOME/.claude/commands"
cp src/commands/profiles.md "$HOME/.claude/commands/profiles.md"
```

### Step 4: Configure (optional)

Create `~/.claude/pai-profiles.json`:

```json
{
  "profilesDir": "~/.claude/profiles",
  "protectedSkills": ["CORE", "Profiles"]
}
```

All fields are optional. Unset fields use defaults.

### Step 5: Verify

```bash
pai-profiles --help
pai-profiles
```

Expected: displays component catalog.

## Installed Layout

```
# CLI (global via bun link)
pai-profiles

# Companion skill (optional)
<skills-dir>/Profiles/SKILL.md

# Slash command (optional)
~/.claude/commands/profiles.md
```

## Harness-Specific Notes

### Claude Code

The CLI works directly. The companion skill auto-discovers via SKILL.md. The slash command registers as `/profiles`.

### OpenCode

The CLI works directly. Register the skill manually per OpenCode configuration.

## Uninstall

```bash
bun unlink pai-profiles
rm -rf "$SKILLS_DIR/Profiles"
rm -f "$HOME/.claude/commands/profiles.md"
```
