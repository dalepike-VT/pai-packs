# pai-learning-science-expert - Installation Guide

## Prerequisites

No external dependencies. This skill is a self-contained reference library.

## Universal Installation

The `src/skills/LearningScience/` directory mirrors the installed skill directory.

### Step 1: Identify your skills directory

| AI Tool | Default Skills Directory |
|---------|------------------------|
| Claude Code | `~/.claude/skills/` |
| OpenCode | `~/.opencode/skills/` |
| Other | Check your tool's documentation |

### Step 2: Copy skill files

```bash
SKILLS_DIR="$HOME/.claude/skills"  # Adjust for your AI tool

cp -r src/skills/LearningScience/ "$SKILLS_DIR/LearningScience/"
```

### Step 3: Verify installation

```bash
ls "$SKILLS_DIR/LearningScience/SKILL.md"
ls "$SKILLS_DIR/LearningScience/references/domains/"
```

Both should show files without error.

## Installed Layout

```
<skills-dir>/LearningScience/
├── SKILL.md
├── references/
│   ├── index.json
│   ├── core-principles.md
│   ├── domains/           (11 topic files)
│   └── sources/
│       ├── hpl2/          (overview + 9 chapter summaries)
│       ├── practitioner-frameworks/  (4 files)
│       └── global-frameworks/        (2 files)
└── assets/
    ├── review-template.md
    ├── design-checklist.md
    └── ai-integration-guide.md
```

## Harness-Specific Notes

### Claude Code

Claude Code auto-discovers `SKILL.md` files. The skill activates when you ask about learning science, instructional design, pedagogical review, or education research.

### OpenCode

Register the skill directory in your OpenCode configuration.

## Uninstall

```bash
rm -rf "$SKILLS_DIR/LearningScience"
```
