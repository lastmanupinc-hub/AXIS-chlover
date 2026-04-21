# Notebook Summary — AXIS Chlover

> Research and knowledge notebook for a library (Markdown)

## Project Synopsis

AXIS Chlover is a library built with Markdown. It contains 94 files across 1 top-level directories. It defines 31 domain models.

## Architecture Overview

- **Files**: 94 files across 1 directories
- **Lines of Code**: 8,494
- **Primary Language**: Markdown
- **Separation Score**: 0.6/10

## Key Concepts

- **`AXISChloverConfig`** — interface (2 fields in `generated-component.tsx`)
- **`AXISChloverConfig`** — interface (0 fields in `generated-component.tsx`)
- **`Edge`** — interface (3 fields in `generative-sketch.ts`)
- **`Node`** — interface (7 fields in `generative-sketch.ts`)
- **`CancelParams`** — interface (1 fields in `spec.types.ts`)
- **`CapabilityAdvertisement`** — interface (5 fields in `spec.types.ts`)
- **`ClientInfo`** — interface (2 fields in `spec.types.ts`)
- **`InitializeParams`** — interface (3 fields in `spec.types.ts`)
- **`InitializeResult`** — interface (3 fields in `spec.types.ts`)
- **`JsonRpcErrorObject`** — interface (3 fields in `spec.types.ts`)

## Conventions

- TypeScript strict mode

## Warnings & Notes

- ⚠ No test files detected
- ⚠ No CI/CD pipeline detected
- ⚠ No lockfile found — dependency versions may be inconsistent

## Configuration Files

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
