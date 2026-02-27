# pai-higher-ed-unit-research - Installation Guide

## Prerequisites

No external dependencies. This skill uses only WebSearch and WebFetch capabilities built into your AI CLI tool.

## Universal Installation

The `src/skills/HigherEdUnitResearch/` directory mirrors the installed skill directory.

### Step 1: Identify your skills directory

| AI Tool | Default Skills Directory |
|---------|------------------------|
| Claude Code | `~/.claude/skills/` |
| OpenCode | `~/.opencode/skills/` |
| Other | Check your tool's documentation |

### Step 2: Copy skill files

```bash
SKILLS_DIR="$HOME/.claude/skills"  # Adjust for your AI tool

cp -r src/skills/HigherEdUnitResearch/ "$SKILLS_DIR/HigherEdUnitResearch/"
```

### Step 3: Verify installation

```bash
ls "$SKILLS_DIR/HigherEdUnitResearch/SKILL.md"
ls "$SKILLS_DIR/HigherEdUnitResearch/Workflows/"
```

Both should show files without error.

## Installed Layout

```
<skills-dir>/HigherEdUnitResearch/
├── SKILL.md
├── ComparativeReportTemplate.md
├── HigherEdContext.md
├── LeaderProfileTemplate.md
├── QueryTemplates.md
├── ResearchBriefTemplate.md
├── UnitProfileSchema.md
├── UnitProfileTemplate.md
├── UnitResearchLens.md
├── Tools/
└── Workflows/
    ├── MultiUnit.md
    ├── SingleUnit.md
    └── UnitUpdate.md
```

## Harness-Specific Notes

### Claude Code

Claude Code auto-discovers `SKILL.md` files. The skill activates when you ask about higher education organizational units, teaching centers, or institutional research.

### OpenCode

Register the skill directory in your OpenCode configuration.

## Uninstall

```bash
rm -rf "$SKILLS_DIR/HigherEdUnitResearch"
```
