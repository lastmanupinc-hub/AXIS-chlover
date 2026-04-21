# Obsidian Skill Pack — AXIS Chlover

> Vault workflows, templates, and prompt snippets for a library project

## Project Overview

AXIS Chlover is a library built with Markdown. It contains 94 files across 1 top-level directories. It defines 31 domain models.

## Daily Note Template

```markdown
# {{date:YYYY-MM-DD}} — Dev Log

## Focus
- [ ] Primary task:
- [ ] Secondary task:

## Decisions
- 

## Blockers
- 

## Notes
- 

## AXIS Chlover Changes
- Files modified:
- Tests added/changed:
- Commit:
```

## ADR Template

```markdown
# ADR-NNN: [Title]

## Status
[Proposed | Accepted | Deprecated | Superseded]

## Context
[What is the issue that we're seeing that is motivating this decision?]

## Decision
[What is the change that we're proposing and/or doing?]

## Consequences
[What becomes easier or harder as a result?]

## References
- Project: [[AXIS Chlover]]
- Related ADRs:
```

## Prompt Snippets

Reusable AI prompt fragments for this project context:

### Project Context Preamble
```
I'm working on AXIS Chlover, a library built with Markdown.
Conventions: TypeScript strict mode.
```

### Code Review Prompt
```
Review this code change for:
1. Correctness — does it do what it claims?
2. Edge cases — what inputs would break it?
3. Conventions — does it match the project style?
4. Tests — what test cases are missing?
```

### Bug Investigation Prompt
```
In AXIS Chlover (Markdown), I'm seeing [describe bug].
Steps to reproduce: [steps]
Expected: [expected behavior]
Actual: [actual behavior]
Help me trace this from the entry point to the failure.
```

### Domain Model Prompt
```
I'm working with the following domain models in AXIS Chlover:
- AXISChloverConfig (interface, 2 fields) — defined in generated-component.tsx
- AXISChloverConfig (interface, 0 fields) — defined in generated-component.tsx
- Edge (interface, 3 fields) — defined in generative-sketch.ts
- Node (interface, 7 fields) — defined in generative-sketch.ts
- CancelParams (interface, 1 fields) — defined in spec.types.ts
- CapabilityAdvertisement (interface, 5 fields) — defined in spec.types.ts
- ClientInfo (interface, 2 fields) — defined in spec.types.ts
- InitializeParams (interface, 3 fields) — defined in spec.types.ts
  ... and 23 more

When generating code that uses these types, import from their source files and
do not redefine them.
```

## Recommended Vault Structure

```
vault/
├── Projects/
│   └── AXIS Chlover/
│       ├── Overview.md
│       ├── Architecture.md
│       ├── ADRs/
│       ├── Meeting Notes/
│       └── Retrospectives/
├── Daily Notes/
├── Templates/
│   ├── Daily Note.md
│   ├── ADR.md
│   └── Bug Report.md
├── Prompts/
│   ├── Context Preamble.md
│   ├── Code Review.md
│   └── Bug Investigation.md
└── References/
```

## Detected Config Files for Vault Import

- `mcp/tsconfig.package.template.json`
- `mcp/tsconfig.root.template.json`
