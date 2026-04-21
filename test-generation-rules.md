# Test Generation Rules — AXIS Chlover

> Testing conventions and generation rules for a library

## Project Overview

AXIS Chlover is a library built with Markdown. It contains 94 files across 1 top-level directories. It defines 31 domain models.

## Test Framework

No test framework detected. Recommended: vitest (TypeScript), pytest (Python), or jest (JavaScript).

## File Naming Convention


## Test Structure


## Domain Model Test Targets

These models were detected in the codebase. Each should have factory helpers and unit tests:

| Model | Kind | Fields | Source |
|-------|------|--------|--------|
| `AXISChloverConfig` | interface | 2 | `generated-component.tsx` |
| `AXISChloverConfig` | interface | 0 | `generated-component.tsx` |
| `Edge` | interface | 3 | `generative-sketch.ts` |
| `Node` | interface | 7 | `generative-sketch.ts` |
| `CancelParams` | interface | 1 | `spec.types.ts` |
| `CapabilityAdvertisement` | interface | 5 | `spec.types.ts` |
| `ClientInfo` | interface | 2 | `spec.types.ts` |
| `InitializeParams` | interface | 3 | `spec.types.ts` |
| `InitializeResult` | interface | 3 | `spec.types.ts` |
| `JsonRpcErrorObject` | interface | 3 | `spec.types.ts` |
| `JsonRpcErrorResponse` | interface | 3 | `spec.types.ts` |
| `ProgressParams` | interface | 3 | `spec.types.ts` |
| `PromptArgument` | interface | 3 | `spec.types.ts` |
| `PromptDefinition` | interface | 3 | `spec.types.ts` |
| `PromptGetParams` | interface | 2 | `spec.types.ts` |
| *... and 16 more* | | | |

### Factory Helper Pattern

Create a factory file (`test-factories.ts`) with sensible defaults for each model:


### High-Complexity Models (prioritize edge-case coverage)

- **`Node`** (7 fields) — test with partial input, null fields, and boundary values
- **`CapabilityAdvertisement`** (5 fields) — test with partial input, null fields, and boundary values

## Test Categories

### Unit Tests
- Test individual functions and methods in isolation
- Mock external dependencies (database, API, file system)
- Target: every exported function should have at least one unit test
- Speed: < 10ms per test

### Integration Tests
- Test module interactions with real dependencies where possible
- Use in-memory databases (SQLite :memory:) instead of mocks when available
- Test API endpoints with real HTTP requests
- Speed: < 500ms per test

## What to Test

### Always Test
- Public API surface (exported functions)
- Error handling paths
- Edge cases: empty input, null, boundary values
- Data transformations and calculations
- State transitions

### Skip Testing
- Private implementation details (test through public API)
- Third-party library behavior
- Simple type definitions
- Configuration files

## Assertion Patterns

| Pattern | When to Use | Example |
|---------|------------|---------|
| `toEqual` | Object/array equality | `expect(result).toEqual({ id: 1 })` |
| `toBe` | Primitive or reference equality | `expect(status).toBe('ready')` |
| `toContain` | Array/string inclusion | `expect(list).toContain('item')` |
| `toThrow` | Error handling | `expect(() => fn()).toThrow()` |
| `toBeGreaterThan` | Numeric bounds | `expect(count).toBeGreaterThan(0)` |
| `toBeTruthy` | Existence check | `expect(result).toBeTruthy()` |

## Untested Exports

These source files export functions without matching test files:

- `dashboard-widget.tsx` — export const dashboardData = ...
- `embed-snippet.ts` — export const PROJECT_CONTEXT = ..., export const CONVENTIONS = ..., export const WARNINGS = ..., export const KEY_ABSTRACTIONS = ..., export function embedProjectContext(): string { ... }
- `generated-component.tsx` — export interface AXISChloverConfig { ... }, export function createAXISChlover(config: AXISChloverConfig) { ... }
- `generative-sketch.ts` — export function renderSketch(canvas: HTMLCanvasElement) { ... }, export { ... }
