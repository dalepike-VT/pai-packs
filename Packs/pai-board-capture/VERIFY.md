# pai-board-capture - Verification Checklist

## Quick Checks

- [ ] `SKILL.md` exists in your skills directory under `BoardCapture/`
- [ ] `Tools/BoardCapture.ts` exists and is readable
- [ ] `Tools/Inference.ts` exists
- [ ] `Tools/prompts/` contains 4 prompt files (pass1, pass2, pass3, quick-mode)

## Functional Test

- [ ] `bun <skills-dir>/BoardCapture/Tools/BoardCapture.ts --help` runs without error
- [ ] Help output shows "BoardCapture - Whiteboard-to-Structured-Content Pipeline"

## Full Pipeline Test (requires a whiteboard image)

- [ ] `bun <skills-dir>/BoardCapture/Tools/BoardCapture.ts <image> --output /tmp/bc-verify` completes
- [ ] Output directory contains `raw-extraction.md`
- [ ] Output directory contains `structured-summary.md`
- [ ] Output directory contains `follow-up.md`
- [ ] Output directory contains `diagrams/` with at least one `.mmd` or `.excalidraw` file

## Quick Mode Test

- [ ] `bun <skills-dir>/BoardCapture/Tools/BoardCapture.ts <image> --quick --output /tmp/bc-quick` completes
- [ ] Quick mode output contains all expected files

## Common Issues

| Symptom | Cause | Fix |
|---------|-------|-----|
| `claude: command not found` | AI CLI not installed | Install Claude Code CLI |
| `Timeout after Xms` | CLI taking too long | Check network, increase timeout |
| `sips` error on HEIC | Not on macOS | Convert HEIC to JPEG manually |
| `magick` not found with `--enhance` | ImageMagick missing | `brew install imagemagick` or skip `--enhance` |
