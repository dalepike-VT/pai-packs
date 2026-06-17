# Harness-Agnostic Pack Installation Guide

## Philosophy

PAI Packs are designed to work with any AI CLI tool that supports skill/agent loading. The core convention is simple: a skill is a directory containing a `SKILL.md` definition file and optional `Tools/`, `Workflows/`, and reference files.

Each pack's `src/skills/<Name>/` directory mirrors the installation target. Copy the skill directory to wherever your AI tool loads skills from, and it works.

## How Different Harnesses Map This Convention

### Claude Code / PAI

**Skills directory:** `~/.claude/skills/<Name>/`

**Installation:**
```bash
cp -r Packs/pai-higher-ed-unit-research/src/skills/HigherEdUnitResearch/ ~/.claude/skills/HigherEdUnitResearch/
```

**Activation:** Claude Code auto-discovers `SKILL.md` files in the skills directory. The frontmatter `description` field triggers activation when user intent matches.

**Native tools available:** `AskUserQuestion`, `TodoWrite`, `Read`, `Write`, `Edit`, `Bash`, `Glob`, `Grep`, `WebFetch`, `WebSearch`, `Task` (subagents)

### OpenCode

**Skills directory:** `~/.opencode/skills/<Name>/` (or per opencode configuration)

**Installation:**
```bash
cp -r Packs/pai-higher-ed-unit-research/src/skills/HigherEdUnitResearch/ ~/.opencode/skills/HigherEdUnitResearch/
```

**Activation:** Register the skill in your opencode configuration. Refer to OpenCode documentation for skill discovery settings.

### Cursor / Windsurf / Other IDE Agents

**Skills directory:** Varies by tool. Check your tool's documentation for custom instruction or skill loading paths.

**General pattern:**
1. Find where your tool loads custom instructions or skills
2. Copy the skill directory there
3. Ensure `SKILL.md` is readable by your agent

### Custom / Self-Hosted Agents

If you're building your own agent framework:

1. **SKILL.md** is the entry point. Parse the YAML frontmatter for metadata (name, description, triggers) and the markdown body for instructions.
2. **Tools/** contains executable code (TypeScript, Python) that extends the agent's capabilities.
3. **Workflows/** contains markdown workflow definitions that guide multi-step processes.
4. **references/** or **assets/** contain domain knowledge the agent can load on demand.

## What's in a SKILL.md

```yaml
---
name: SkillName
description: >
  When to activate this skill and what it does.
  This is used for intent matching.
metadata:
  author: author-name
  version: "1.0"
  category: [category]
---

# Skill Name

Instructions for the AI agent when this skill is activated.
Includes trigger conditions, available tools, workflow routing,
and behavioral guidelines.
```

## Pack Types and Their Install Patterns

| Pack Type | Contains | Install Pattern |
|-----------|----------|-----------------|
| **skill** | SKILL.md + optional Tools/Workflows/ | Copy `src/skills/<Name>/` to skills directory |
| **agent** | SKILL.md with agent personality/behavior | Copy `src/skills/<Name>/` to skills directory |
| **plugin** | CLI tool with package.json | Follow INSTALL.md (may need `bun install`) |

## Prerequisites

Some packs require external tools. These are documented in each pack's INSTALL.md under "Prerequisites." Common requirements:

| Prerequisite | Used By | Install |
|-------------|---------|---------|
| `bun` | Packs with TypeScript tools | `curl -fsSL https://bun.sh/install \| bash` |
| `pdftotext` | Paper processing packs | `brew install poppler` (macOS) |
| `pandoc` | Document conversion packs | `brew install pandoc` (macOS) |
| `tesseract` | OCR packs | `brew install tesseract` (macOS) |

## API Keys

Some packs require API credentials (e.g., Amadeus for travel). These are always documented in INSTALL.md and stored in environment variables, never in pack source files.

## Verification

Every pack includes a `VERIFY.md` with a checklist to confirm successful installation. Run through it after installing to ensure everything works.
