# Architecture Summary: AXIS Chlover

> library

## Project Overview

AXIS Chlover is a library built with Markdown. It contains 94 files across 1 top-level directories. It defines 31 domain models.

## Overview

- **Primary Language:** Markdown
- **Project Type:** library
- **Files:** 94 (8494 LOC)
- **Directories:** 1

## Directory Layout

- `mcp/` — project_directory (12 files)

## Domain Models

Detected 31 domain models:

| Model | Kind | Fields | Source |
|-------|------|--------|--------|
| `AXISChloverConfig` | interface | 2 | generated-component.tsx |
| `AXISChloverConfig` | interface | 0 | generated-component.tsx |
| `Edge` | interface | 3 | generative-sketch.ts |
| `Node` | interface | 7 | generative-sketch.ts |
| `CancelParams` | interface | 1 | spec.types.ts |
| `CapabilityAdvertisement` | interface | 5 | spec.types.ts |
| `ClientInfo` | interface | 2 | spec.types.ts |
| `InitializeParams` | interface | 3 | spec.types.ts |
| `InitializeResult` | interface | 3 | spec.types.ts |
| `JsonRpcErrorObject` | interface | 3 | spec.types.ts |
| `JsonRpcErrorResponse` | interface | 3 | spec.types.ts |
| `ProgressParams` | interface | 3 | spec.types.ts |
| `PromptArgument` | interface | 3 | spec.types.ts |
| `PromptDefinition` | interface | 3 | spec.types.ts |
| `PromptGetParams` | interface | 2 | spec.types.ts |
| `PromptGetResult` | interface | 1 | spec.types.ts |
| `PromptMessage` | interface | 2 | spec.types.ts |
| `ResourceContent` | interface | 4 | spec.types.ts |
| `ResourceDefinition` | interface | 4 | spec.types.ts |
| `ResourceReadParams` | interface | 1 | spec.types.ts |
| `ResourceReadResult` | interface | 1 | spec.types.ts |
| `ResourcesListResult` | interface | 2 | spec.types.ts |
| `ResourceTemplate` | interface | 4 | spec.types.ts |
| `ServerInfo` | interface | 2 | spec.types.ts |
| `SessionContext` | interface | 4 | spec.types.ts |
| *… 6 more* | | | |

## Tooling


## Conventions

- TypeScript strict mode

## Warnings

- ⚠️ No test files detected
- ⚠️ No CI/CD pipeline detected
- ⚠️ No lockfile found — dependency versions may be inconsistent

## File Tree

```
ab-test-plan.md (2.6 KB)
agent-purchasing-playbook.md (16.0 KB)
AGENTS.md (9.9 KB)
architecture-summary.md (6.3 KB)
artifact-spec.md (1.4 KB)
asset-checklist.md (1.2 KB)
asset-guidelines.md (1.7 KB)
automation-pipeline.yaml (2.7 KB)
brand-board.md (4.5 KB)
brand-guidelines.md (2.6 KB)
campaign-brief.md (2.0 KB)
canvas-spec.json (3.2 KB)
capability-registry.json (1.7 KB)
channel-rulebook.md (3.3 KB)
checkout-flow.md (10.4 KB)
citation-index.json (1.1 KB)
CLAUDE.md (6.2 KB)
collection-map.md (1.7 KB)
commerce-registry.json (6.2 KB)
component-guidelines.md (1.8 KB)
component-library.json (4.8 KB)
component-theme-map.json (1.7 KB)
connector-map.yaml (3.0 KB)
content-audit.md (1.9 KB)
content-constraints.md (2.7 KB)
cost-estimate.json (5.1 KB)
cro-playbook.md (1.5 KB)
dark-mode-tokens.json (3.1 KB)
dashboard-widget.tsx (1.2 KB)
dependency-hotspots.md (0.6 KB)
embed-snippet.ts (1.2 KB)
export-manifest.yaml (2.2 KB)
funnel-map.md (2.4 KB)
generated-component.tsx (1.3 KB)
generative-sketch.ts (4.1 KB)
graph-prompt-map.json (9.7 KB)
incident-template.md (2.8 KB)
layout-patterns.md (1.6 KB)
linking-policy.md (2.3 KB)
mcp-config.json (9.7 KB)
mcp-registry-metadata.json (0.6 KB)
mcp/build-artifacts.md (1.0 KB)
mcp/core-implementation-artifacts.md (16.5 KB)
mcp/fintech-domain-schema.yaml (2.9 KB)
mcp/fintech-mcp-surface-package.md (4.6 KB)
mcp/monorepo-structure.md (3.2 KB)
mcp/package-json.package.template.json (0.6 KB)
mcp/package-json.root.template.json (0.7 KB)
mcp/project-setup.md (0.9 KB)
mcp/README.md (1.9 KB)
mcp/testing-documentation-polish-artifacts.md (2.0 KB)
mcp/tsconfig.package.template.json (0.7 KB)
mcp/tsconfig.root.template.json (1.1 KB)
messaging-system.yaml (1.4 KB)
meta-tag-audit.json (1.8 KB)
negotiation-rules.md (6.9 KB)
notebook-summary.md (2.2 KB)
obsidian-skill-pack.md (2.9 KB)
parameter-pack.json (2.2 KB)
policy-pack.md (2.4 KB)
poster-layouts.md (2.7 KB)
product-schema.json (7.6 KB)
PROJECT_BACKGROUND_AND_RESTART.md (7.1 KB)
prompt-diff-report.md (1.2 KB)
protocol-spec.md (9.0 KB)
refactor-checklist.md (2.7 KB)
remotion-script.ts (3.2 KB)
render-config.json (3.9 KB)
repo-run-stats.json (1.9 KB)
research-threads.md (1.9 KB)
root-cause-checklist.md (4.2 KB)
route-priority-map.md (0.3 KB)
scene-plan.md (2.3 KB)
schema-recommendations.json (0.5 KB)
sequence-pack.md (1.9 KB)
server-manifest.yaml (9.9 KB)
social-pack.md (1.6 KB)
source-map.json (3.5 KB)
spec.types.ts (5.3 KB)
storyboard.md (4.2 KB)
study-brief.md (2.9 KB)
superpower-pack.md (1.5 KB)
template-pack.md (2.2 KB)
test-generation-rules.md (3.8 KB)
theme-guidelines.md (9.3 KB)
theme.css (9.9 KB)
token-budget-plan.md (2.2 KB)
tracing-rules.md (2.3 KB)
ui-audit.md (2.2 KB)
variation-matrix.json (5.5 KB)
vault-rules.md (2.3 KB)
voice-and-tone.md (2.8 KB)
workflow-pack.md (2.2 KB)
workflow-registry.json (2.5 KB)
```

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
    "exactOptionalPropertyTypes": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "composite": true,
    "baseUrl": ".",
    "paths": {
      "@packages/*": [
        "../*/src"
      ]
... (11 more lines)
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
    "allowSyntheticDefaultImports": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "composite": true,
    "baseUrl": ".",
    "paths": {
      "@apps/*": [
        "apps/*/src"
... (35 more lines)
```

---
*Generated by Axis Search — 2026-04-21*
