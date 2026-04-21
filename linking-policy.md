# Linking Policy — AXIS Chlover

> Rules for how notes should be interconnected in the knowledge graph

## Project Overview

AXIS Chlover is a library built with Markdown. It contains 94 files across 1 top-level directories. It defines 31 domain models.

## Link Types

| Link Type | Syntax | When to Use |
|----------|--------|-------------|
| Direct link | `[[Note Name]]` | Referencing a specific note |
| Aliased link | `[[Note Name\|display text]]` | When note name is long or context differs |
| Header link | `[[Note Name#Section]]` | Linking to a specific section |
| Embedded | `![[Note Name]]` | Including note content inline |
| External | `[text](url)` | Linking to external resources |

## Mandatory Links

These links are required to maintain graph integrity:

1. Every code note → `[[AXIS Chlover]]` (project hub)
2. Every ADR → the triggering note or issue
3. Every daily note → notes created or modified that day
4. Every bug report → the affected module or file note
5. Every meeting note → action items as linked notes

## Hub Notes

Maintain these high-connectivity notes as navigation anchors:

| Hub | Purpose | Minimum Links |
|-----|---------|--------------|
| `[[AXIS Chlover]]` | Project overview | 10+ |
| `[[Architecture]]` | System design | 5+ |
| `[[ADR Index]]` | Decision log | All ADRs |
| `[[Tech Stack]]` | Technology choices | All framework notes |

## Code-to-Vault Mapping

Map high-importance code files to vault notes for traceability:

## Anti-Patterns

Avoid these linking mistakes:

- **Orphan notes** — Notes with zero incoming links are invisible in the graph
- **Over-linking** — Don't link every word; link concepts, decisions, and references
- **Dead links** — Regularly check for `[[broken links]]` and fix or create them
- **Circular-only links** — Two notes linking only to each other with no broader connections
- **Flat structure** — Relying only on folders instead of links for organization

## Graph Health Metrics

Track these metrics to ensure vault health:

| Metric | Target | Check Frequency |
|--------|--------|----------------|
| Orphan notes | < 10% of total | Weekly |
| Average links per note | > 3 | Monthly |
| Hub note connectivity | > 10 links | Monthly |
| Dead links | 0 | Weekly |
| Notes without tags | 0 | Weekly |
