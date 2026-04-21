# Study Brief — AXIS Chlover

> Structured learning guide for understanding this codebase

## Prerequisites

Before diving into this codebase, you should be comfortable with:

- **Markdown** — the primary language

## Recommended Reading Order

### Phase 1: Orientation

1. Read the project README and any CONTRIBUTING.md
2. Understand the top-level directory structure:

   - `mcp` — project_directory (12 files)

### Phase 2: Entry Points

Identify the main entry point by checking package.json `main` or `bin` fields.

### Phase 3: Core Domain Models

These are the core data structures that define what the system works with:

| Model | Kind | Fields | File |
|-------|------|--------|------|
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
| *(+21 more)* | | | |

### Phase 4: Data Flow

Trace the flow of data through the system:

- Follow the primary entry point → processing → output chain

### Phase 5: Testing

No test framework detected. Consider adding tests as you learn.

## Study Questions

Answer these to confirm understanding:

1. What is the primary purpose of AXIS Chlover?
2. What happens when a request enters the system?
3. Where is state stored and how is it managed?
4. What are the key boundaries between modules?
5. What would break if you renamed the primary entry point?
6. Trace the lifecycle of a `Node` from creation to storage. What touches it?
7. Which domain model has the most dependencies? Is that appropriate?

## Configuration Overview

### `mcp/tsconfig.package.template.json`

```json
{
  "$schema": "https://json.schemastore.org/tsconfig",
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "rootDir": "src",
    "outDir": "dist",
    "tsBuildInfoFile": "dist/.tsbuildinfo",
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": [
      "ES2022"
    ],
    "strict": true,
    "noUncheckedIndexedAccess": true,
... (21 more lines)
```

### `mcp/tsconfig.root.template.json`

```json
{
  "$schema": "https://json.schemastore.org/tsconfig",
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": [
      "ES2022"
    ],
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
... (45 more lines)
```
