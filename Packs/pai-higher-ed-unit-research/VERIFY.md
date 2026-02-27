# pai-higher-ed-unit-research - Verification Checklist

## File Checks

- [ ] `SKILL.md` exists in your skills directory under `HigherEdUnitResearch/`
- [ ] `Workflows/SingleUnit.md` exists
- [ ] `Workflows/MultiUnit.md` exists
- [ ] `Workflows/UnitUpdate.md` exists
- [ ] `HigherEdContext.md` exists (domain knowledge)
- [ ] `UnitProfileSchema.md` exists (data model)
- [ ] `QueryTemplates.md` exists (search patterns)

## Functional Test

Ask your AI agent:

- [ ] "Profile the Center for Teaching and Learning at Stanford" produces a structured unit profile
- [ ] The profile covers all 7 dimensions (Charter, Leadership, Org Position, Services, Artifacts, Staffing, Recognition)
- [ ] Sources are cited with URLs

## Multi-Unit Test (optional, takes longer)

- [ ] "Compare teaching centers at MIT, Stanford, and Georgia Tech" discovers and profiles 3 units
- [ ] Output includes a comparative analysis section

## Common Issues

| Symptom | Cause | Fix |
|---------|-------|-----|
| No results returned | WebSearch not available | Ensure your AI tool has web search capability |
| Hallucinated names/numbers | Anti-hallucination guardrails bypassed | Report as bug - skill should cite or mark uncertain |
| Slow research | Sequential execution | Expected in non-PAI environments; PAI enables parallel agents |
