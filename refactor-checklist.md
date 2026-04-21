# Refactor Checklist — AXIS Chlover

> Systematic refactoring guide based on codebase analysis

## Project Overview

AXIS Chlover is a library built with Markdown. It contains 94 files across 1 top-level directories. It defines 31 domain models.

## Risk Assessment

No dependency hotspots detected. Codebase has even dependency distribution.

## Pre-Refactor Checklist

Before starting any refactor:

- [ ] Existing tests pass (run full suite)
- [ ] The refactor target has test coverage (add tests if not)
- [ ] The goal is clear: what improves and what stays the same
- [ ] A branch has been created for the refactor
- [ ] No other in-progress work touches the same files

## Refactoring Patterns

### Extract Function
- **When:** A block of code inside a function does one distinct thing
- **How:** Move the block to a named function, pass needed values as parameters
- **Test:** Existing tests still pass + new unit test for extracted function

### Extract Module
- **When:** A file has multiple unrelated responsibilities
- **How:** Move related functions/types to a new file, update imports
- **Test:** All existing imports resolve, no circular dependencies introduced

### Simplify Conditionals
- **When:** Nested if/else chains or complex boolean expressions
- **How:** Extract conditions to named booleans, use early returns, use lookup tables
- **Test:** Cover all branches before and after

### Replace Magic Values
- **When:** Hardcoded strings, numbers, or config values in business logic
- **How:** Extract to named constants or config
- **Test:** Behavior unchanged, constants are importable

## Domain Model Complexity

Models with a high field count are strong candidates for decomposition or value-object extraction:

| Model | Kind | Fields | Source |
|-------|------|--------|--------|
| `Node` | interface | 7 consider splitting | `generative-sketch.ts` |
| `CapabilityAdvertisement` | interface | 5 | `spec.types.ts` |
| `ResourceContent` | interface | 4 | `spec.types.ts` |
| `ResourceDefinition` | interface | 4 | `spec.types.ts` |
| `ResourceTemplate` | interface | 4 | `spec.types.ts` |
| `SessionContext` | interface | 4 | `spec.types.ts` |
| `ToolContentBlock` | interface | 4 | `spec.types.ts` |
| `ToolDefinition` | interface | 4 | `spec.types.ts` |
| `ToolSchema` | interface | 4 | `spec.types.ts` |
| `Edge` | interface | 3 | `generative-sketch.ts` |
| *... and 21 more* | | | |

## Post-Refactor Checklist

- [ ] All tests pass
- [ ] No new circular dependencies (check import graph)
- [ ] Build succeeds with no new warnings
- [ ] No dead code left behind (unused imports, unreachable branches)
- [ ] Type coverage maintained or improved
- [ ] Commit message describes what changed and why
