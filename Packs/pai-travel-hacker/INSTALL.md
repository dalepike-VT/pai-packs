# pai-travel-hacker - Installation Guide

## Prerequisites

```bash
which python3    # Required: Python 3
pip show amadeus # Required: Amadeus Python SDK
```

If the `amadeus` package is missing:

```bash
uv pip install amadeus
# or: pip install amadeus
```

You also need Amadeus API credentials (free):
1. Sign up at https://developers.amadeus.com
2. Create an app in your dashboard
3. Copy the Client ID and Client Secret

## Universal Installation

The `src/skills/TravelHacker/` directory mirrors the installed skill directory.

### Step 1: Identify your skills directory

| AI Tool | Default Skills Directory |
|---------|------------------------|
| Claude Code | `~/.claude/skills/` |
| OpenCode | `~/.opencode/skills/` |
| Other | Check your tool's documentation |

### Step 2: Copy skill files

```bash
SKILLS_DIR="$HOME/.claude/skills"  # Adjust for your AI tool

cp -r src/skills/TravelHacker/ "$SKILLS_DIR/TravelHacker/"
chmod +x "$SKILLS_DIR/TravelHacker/Tools/TravelTools.py"
```

### Step 3: Set environment variables

Add to your shell profile or `.env` file:

```bash
export AMADEUS_CLIENT_ID="your_client_id"
export AMADEUS_CLIENT_SECRET="your_client_secret"
```

### Step 4: Configure home airport

Edit `SKILL.md` in your installed skill directory. Replace the `{{HOME_AIRPORT}}` and `{{NEAREST_HUB}}` placeholders in the "Your Airports" section with your actual IATA codes.

Also edit the workflow files (`Workflows/CompareTrips.md` and `Workflows/StopoverHack.md`) to replace `{{HOME_AIRPORT}}`.

### Step 5: Verify installation

```bash
python3 "$SKILLS_DIR/TravelHacker/Tools/TravelTools.py" search-flights \
  --origin JFK --destination LHR \
  --departure-date 2026-06-01 --return-date 2026-06-08 \
  --adults 1
```

Expected: JSON output with flight offers.

## Installed Layout

```
<skills-dir>/TravelHacker/
├── SKILL.md
├── Prospectus.md
├── Tools/
│   └── TravelTools.py
└── Workflows/
    ├── CompareTrips.md
    └── StopoverHack.md
```

## Harness-Specific Notes

### Claude Code

Claude Code auto-discovers `SKILL.md` files. The skill activates when you mention travel comparisons, flight searches, or stopover hacking.

### OpenCode

Register the skill directory in your OpenCode configuration.

## Uninstall

```bash
rm -rf "$SKILLS_DIR/TravelHacker"
```
