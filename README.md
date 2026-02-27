# PAI Packs

Distributable skill and agent packs for AI CLI tools. Each pack is a self-contained capability that can be installed into Claude Code, OpenCode, Cursor, or any AI agent that supports skill loading.

## Available Packs

| Pack | Type | Description | Platform | Tier |
|------|------|-------------|----------|------|
| [pai-board-capture](Packs/pai-board-capture/) | skill | Multi-pass whiteboard photo extraction via Claude Vision | agnostic | Production |
| [pai-higher-ed-unit-research](Packs/pai-higher-ed-unit-research/) | skill | Research and profile organizational units in higher education | agnostic | Production |
| [pai-travel-hacker](Packs/pai-travel-hacker/) | skill | Travel cost comparison with Amadeus GDS integration | agnostic | Production |
| [pai-learning-science-expert](Packs/pai-learning-science-expert/) | skill | Learning science reference library with progressive disclosure | agnostic | Production |
| [pai-straight-talk-advisor](Packs/pai-straight-talk-advisor/) | agent | Adversarial review for proposals, strategies, and plans | agnostic | Functional |
| [pai-paper-processor](Packs/pai-paper-processor/) | skill | Academic paper analysis with higher education lens | agnostic | Functional |
| [pai-leadership-mentor](Packs/pai-leadership-mentor/) | skill | Leadership coaching grounded in MOR Leaders Program frameworks | agnostic | Functional |
| [pai-profiles](Packs/pai-profiles/) | plugin | Capability profile management for PAI systems | agnostic | Functional |
| [pai-hotlist](Packs/pai-hotlist/) | skill | Commitment and action item tracking with deadline management | agnostic | Early |

## For AI Agents

To install a pack, read its `INSTALL.md`:

```
Read Packs/pai-board-capture/INSTALL.md and follow the installation steps.
Copy files from src/skills/BoardCapture/ to the user's skills directory.
Then run through VERIFY.md to confirm success.
```

Browse `Packs/` to see all available packs. Each pack is self-contained with README.md (overview), INSTALL.md (installation), VERIFY.md (verification), and src/ (source files).

## For Humans

### Quick Install (Any Pack)

```bash
# Clone the repo
git clone https://github.com/dalepike-VT/pai-packs.git

# Copy a skill to your AI tool's skills directory
cp -r pai-packs/Packs/pai-board-capture/src/skills/BoardCapture/ ~/.claude/skills/BoardCapture/

# Or for OpenCode
cp -r pai-packs/Packs/pai-board-capture/src/skills/BoardCapture/ ~/.opencode/skills/BoardCapture/
```

### Bundle Install

Bundles are curated collections of packs. See [Bundles/](Bundles/) for available bundles.

```bash
# Install the Higher Ed Professional bundle (5 packs)
cd pai-packs
bun run Bundles/higher-ed-professional/install.ts
```

## Bundles

| Bundle | Packs Included | Description |
|--------|---------------|-------------|
| [higher-ed-professional](Bundles/higher-ed-professional/) | paper-processor, higher-ed-unit-research, learning-science-expert, leadership-mentor, straight-talk-advisor | Curated pack for higher education professionals |

## Pack Structure

Each pack follows the PAI PAC v2.0 convention:

```
Packs/pai-example/
├── README.md       # Overview with YAML frontmatter (name, type, platform, etc.)
├── INSTALL.md      # Installation guide (universal-first, then harness-specific)
├── VERIFY.md       # Verification checklist
└── src/
    └── skills/
        └── ExampleSkill/
            ├── SKILL.md      # Skill definition (entry point)
            ├── Tools/        # Executable code (optional)
            └── Workflows/    # Workflow definitions (optional)
```

See [docs/HARNESS-AGNOSTIC-GUIDE.md](docs/HARNESS-AGNOSTIC-GUIDE.md) for how different AI tools map this convention.

## Validation

```bash
# Validate all packs
bun run validate

# Validate a specific pack
bun run validate pai-board-capture
```

The validator checks:
- Required files (README.md, INSTALL.md, VERIFY.md, src/)
- YAML frontmatter in README.md
- SKILL.md presence and workflow reference integrity (skill/agent packs)
- No personal references leaked into source files
- No cross-pack dependencies

## License

MIT
