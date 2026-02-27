---
name: pai-hotlist
pack-id: pai-hotlist
version: "0.1.0"
author: Dale Pike
type: skill
platform: agnostic
tier: Early
license: MIT
description: >
  Commitment and action item tracking with deadline management.
  Tracks what you owe others and what others owe you, with deadline sorting,
  stakeholder sync, and integration hooks for meeting/inbox processors.
prerequisites: []
---

# pai-hotlist

Centralized commitment tracker for AI coding assistants. Maintains a single markdown file that tracks what you've promised to others and what others have promised to you, with deadline sorting and stakeholder file sync.

## What It Does

Two main sections:

- **My Commitments** - Things you've promised to others, sorted by deadline
- **Waiting On Others** - Things others have promised to you, sorted by deadline

Items are added manually or proposed by upstream skills (meeting processors, inbox processors). You approve what lands on the hotlist.

## Usage Examples

```
"Add to hotlist: send budget draft to Mark by Friday"
"Show my hotlist"
"What's overdue?"
"Hotlist for Sharon"
"Complete the budget draft"
"Edit hotlist a3f7c2e1: deadline 2026-03-15"
```

## Data Model

| Field | Description |
|-------|-------------|
| ID | 8-char deterministic hash for deduplication |
| Item | What was committed |
| To/From | The other party |
| Deadline | ISO date or "TBD" |
| Source | Where detected (meeting, email, manual) |
| Status | Open, In Progress, or Done |

## Workflows

| Workflow | Description |
|----------|-------------|
| AddItem | Add a new commitment |
| CompleteItem | Mark done + archive rotation |
| ViewHotlist | View with filtering |
| EditItem | Modify existing items |
| Backfill | Import from existing files |

## Prerequisites

No external dependencies. Uses markdown files for storage.

## License

MIT
