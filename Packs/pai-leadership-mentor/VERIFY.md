# pai-leadership-mentor - Verification Checklist

## File Checks

- [ ] `SKILL.md` exists in your skills directory under `LeadershipMentor/`
- [ ] `knowledge-base.md` exists (674-line framework reference)
- [ ] `examples/coaching-session.md` exists

## Functional Test

Ask your AI agent:

- [ ] "I'm struggling with a team member who resists every change I propose" triggers coaching mode
- [ ] Response acknowledges the emotional dimension before analyzing
- [ ] Response introduces a named framework (e.g., Bridges' Model, Adoption Curve)
- [ ] Response ends with a reflective question

## Common Issues

| Symptom | Cause | Fix |
|---------|-------|-----|
| Generic advice without frameworks | knowledge-base.md not loaded | Verify file exists alongside SKILL.md |
| Jumps straight to advice | SKILL.md coaching methodology not loaded | Check SKILL.md is complete |
