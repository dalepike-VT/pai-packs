# pai-travel-hacker - Verification Checklist

## File Checks

- [ ] `SKILL.md` exists in your skills directory under `TravelHacker/`
- [ ] `Tools/TravelTools.py` exists and is executable
- [ ] `Workflows/CompareTrips.md` exists
- [ ] `Workflows/StopoverHack.md` exists
- [ ] `{{HOME_AIRPORT}}` placeholders have been replaced with actual IATA codes

## Environment Checks

- [ ] `python3 -c "import amadeus"` runs without error
- [ ] `AMADEUS_CLIENT_ID` environment variable is set
- [ ] `AMADEUS_CLIENT_SECRET` environment variable is set

## Functional Test

```bash
python3 <skills-dir>/TravelHacker/Tools/TravelTools.py search-flights \
  --origin JFK --destination LHR \
  --departure-date 2026-06-01 --return-date 2026-06-08 \
  --adults 1
```

- [ ] Command returns JSON with flight offers
- [ ] No authentication errors

## Workflow Test

Ask your AI agent:

- [ ] "How much to fly to London next month?" returns flight prices
- [ ] "Compare Paris vs Barcelona for a week" produces a side-by-side comparison table

## Common Issues

| Symptom | Cause | Fix |
|---------|-------|-----|
| `ModuleNotFoundError: amadeus` | Package not installed | `uv pip install amadeus` |
| `401 Unauthorized` | Bad credentials | Check `AMADEUS_CLIENT_ID` and `AMADEUS_CLIENT_SECRET` |
| `{{HOME_AIRPORT}}` in results | Placeholders not configured | Edit SKILL.md and workflow files |
| No hotel results | City not in Amadeus database | Try larger/more popular cities |
