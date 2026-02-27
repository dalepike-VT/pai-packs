# pai-hotlist - Verification Checklist

## File Checks

- [ ] `SKILL.md` exists in your skills directory under `Hotlist/`
- [ ] `Workflows/` contains 5 workflow files (AddItem, Backfill, CompleteItem, EditItem, ViewHotlist)
- [ ] `templates/HOTLIST.md` exists
- [ ] `templates/HOTLIST-ARCHIVE.md` exists
- [ ] Hotlist file created at your chosen location

## Functional Test

- [ ] "Show my hotlist" displays the hotlist (empty or populated)
- [ ] "Add to hotlist: test item to nobody by tomorrow" creates an entry
- [ ] Entry has an 8-char ID, correct deadline, and Open status
- [ ] "What's overdue?" filters appropriately

## Common Issues

| Symptom | Cause | Fix |
|---------|-------|-----|
| "Hotlist file not found" | Path not configured | Update SKILL.md with your hotlist file path |
| Items not sorting | Deadline format wrong | Use ISO dates (YYYY-MM-DD) |
