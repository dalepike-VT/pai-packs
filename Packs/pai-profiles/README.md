---
name: pai-profiles
pack-id: pai-profiles
version: "1.0.0"
author: Dale Pike
type: plugin
platform: agnostic
tier: Functional
license: MIT
description: >
  Capability profile management for PAI systems.
  Toggle skills, agents, hooks, and plugins on/off for different workflows.
  Includes CLI tool, slash command, and companion skill.
prerequisites:
  - bun
---

# pai-profiles

A plugin for managing capability profiles in AI CLI tool installations. Toggle skills, agents, hooks, and plugins on/off for different workflows.

## What It Does

- **Profile switching** - Named configurations that activate specific component sets
- **Component management** - Enable/disable individual skills, agents, and plugins
- **Group management** - Toggle collections of related components together
- **Catalog display** - Full inventory of installed components with status

## Quick Start

```bash
# Show catalog of all components
pai-profiles

# Switch to a profile
pai-profiles development

# Enable/disable individual components
pai-profiles enable Research
pai-profiles disable Browser
```

## Commands

```
pai-profiles                     Full catalog display
pai-profiles <profile>           Apply a named profile
pai-profiles enable <name>       Enable a component
pai-profiles disable <name>      Disable a component
pai-profiles group list          List all groups
pai-profiles group enable <name> Enable all in group
pai-profiles packs               Show pack install status
pai-profiles index               Regenerate component index
```

## Prerequisites

- [Bun](https://bun.sh) runtime

## License

MIT
