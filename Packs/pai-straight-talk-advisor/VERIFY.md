# pai-straight-talk-advisor - Verification Checklist

## File Checks

- [ ] `SKILL.md` exists in your skills directory under `StraightTalkAdvisor/`

## Functional Test

Ask your AI agent:

- [ ] "Review this plan: [paste a short proposal]" triggers the straight talk review
- [ ] Review includes the 5-principle analysis
- [ ] Review ends with a clear verdict (ship it / revise it / rethink it)
- [ ] Tone is direct but not hostile

## Common Issues

| Symptom | Cause | Fix |
|---------|-------|-----|
| Generic review without principles | SKILL.md not loaded | Verify skill directory location |
| No verdict at end | Skill partially loaded | Check SKILL.md is complete |
