# pai-profiles - Verification Checklist

## CLI Checks

- [ ] `pai-profiles` command is available (via `bun link`)
- [ ] `pai-profiles` displays component catalog without error
- [ ] `pai-profiles enable <skill-name>` succeeds
- [ ] `pai-profiles disable <skill-name>` succeeds

## Companion Skill Checks (if installed)

- [ ] `SKILL.md` exists in your skills directory under `Profiles/`
- [ ] Asking "show my profiles" in session activates the skill

## Slash Command Checks (if installed)

- [ ] `/profiles` command is available in your AI CLI tool

## Common Issues

| Symptom | Cause | Fix |
|---------|-------|-----|
| `command not found: pai-profiles` | Not linked | Run `bun link` in the src/ directory |
| Empty catalog | No skills installed | Install some skills first |
| `Cannot find module` | Dependencies not installed | Run `bun install` in src/ directory |
