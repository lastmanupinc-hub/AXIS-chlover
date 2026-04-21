# Template Pack — AXIS Chlover

Generated: 2026-04-21T04:03:18.663Z

## Project Overview

AXIS Chlover is a library built with Markdown. It contains 94 files across 1 top-level directories. It defines 31 domain models.

Obsidian note templates for consistent knowledge capture.

## Template: Decision Record

```markdown
---
type: decision
project: AXIS Chlover
date: {{date}}
status: proposed | accepted | deprecated
---
# Decision: {{title}}

## Context
What is the issue we're deciding on?

## Options Considered
1. Option A — description, pros, cons
2. Option B — description, pros, cons

## Decision
What we decided and why.

## Consequences
What changes as a result of this decision.

## Related
- [[architecture-summary]]
- [[]]
```

## Template: Meeting Notes

```markdown
---
type: meeting
project: AXIS Chlover
date: {{date}}
attendees: 
---
# Meeting: {{title}}

## Agenda
- 

## Notes
- 

## Action Items
- [ ] Item — @owner — due: 

## Decisions Made
- See [[decision-record-{{date}}]]
```

## Template: Bug Investigation

```markdown
---
type: investigation
project: AXIS Chlover
date: {{date}}
severity: low | medium | high | critical
status: investigating | root-caused | resolved
---
# Bug: {{title}}

## Symptoms
What was observed?

## Reproduction Steps
1. 

## Root Cause
See [[root-cause-checklist]] for systematic analysis.

## Fix
What was changed and why.

## Prevention
- [ ] Regression test added
- [ ] Monitoring updated
```

## Template: Technical Concept

```markdown
---
type: concept
project: AXIS Chlover
tags: ["mcp/ (project_directory)"]
---
# {{title}}

## Definition
One-paragraph explanation of this concept.

## In This Project
How this concept applies specifically to AXIS Chlover.

## Related Concepts
- [[]]

## Code References
- `path/to/file.ts` — description
```

## Template: Sprint Retrospective

```markdown
---
type: retrospective
project: AXIS Chlover
date: {{date}}
sprint: 
---
# Retro: Sprint {{sprint}}

## What Went Well
- 

## What Could Improve
- 

## Action Items
- [ ] 

## Metrics
| Metric | Target | Actual |
|--------|--------|--------|
| Velocity | | |
| Bugs Fixed | | |
| Tests Added | | |
```

## Source File Summary

Total source files: 94
Config files: mcp/tsconfig.package.template.json, mcp/tsconfig.root.template.json
