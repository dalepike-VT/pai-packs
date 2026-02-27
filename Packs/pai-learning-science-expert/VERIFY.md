# pai-learning-science-expert - Verification Checklist

## File Checks

- [ ] `SKILL.md` exists in your skills directory under `LearningScience/`
- [ ] `references/index.json` exists
- [ ] `references/core-principles.md` exists
- [ ] `references/domains/` contains 11 topic files
- [ ] `references/sources/hpl2/overview.md` exists
- [ ] `references/sources/hpl2/chapters/` contains 9 chapter files
- [ ] `assets/` contains 3 files (review-template, design-checklist, ai-integration-guide)

## Functional Test

Ask your AI agent:

- [ ] "What does learning science say about spaced practice?" returns evidence-based answer
- [ ] Response cites specific sources (HPL II, practitioner frameworks)
- [ ] "Review this assignment for learning science alignment" triggers the review template

## Domain Coverage Test

- [ ] "Explain cognitive load theory" loads the cognitive-load-and-scaffolding domain file
- [ ] "How does motivation affect learning?" loads the motivation-and-identity domain file
- [ ] "What role does culture play in learning?" loads the culture-and-context domain file

## Common Issues

| Symptom | Cause | Fix |
|---------|-------|-----|
| Generic answers without citations | SKILL.md not loaded | Verify skill directory is in the right location |
| Missing domain details | Reference files not found | Check that `references/` directory was copied completely |
| No template output | Assets not found | Verify `assets/` directory exists |
