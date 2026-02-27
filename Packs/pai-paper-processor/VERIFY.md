# pai-paper-processor - Verification Checklist

## File Checks

- [ ] `SKILL.md` exists in your skills directory under `PaperProcessor/`
- [ ] `HigherEdLens.md` exists
- [ ] `Workflows/ProcessPaper.md` exists
- [ ] `Workflows/QuickAnalysis.md` exists

## Prerequisite Checks

- [ ] `pdftotext -v` runs without error (poppler installed)

## Functional Test

- [ ] Provide a PDF academic paper and ask "Process this paper"
- [ ] Output includes structured summary with methodology assessment
- [ ] Output includes higher education implications section
- [ ] "Quick analysis of this paper" produces a concise 1-page summary

## Common Issues

| Symptom | Cause | Fix |
|---------|-------|-----|
| `pdftotext: command not found` | poppler not installed | `brew install poppler` (macOS) |
| Empty extraction | Scanned PDF (image-based) | Use OCR-capable PDF or pre-process with tesseract |
| Generic summary | HigherEdLens.md not loaded | Verify file exists alongside SKILL.md |
