# Root Cause Checklist — AXIS Chlover

> library | Markdown | 94 files | 8,494 LOC

## Triage Workflow

```
1. Reproduce → 2. Isolate → 3. Trace → 4. Root Cause → 5. Fix → 6. Verify → 7. Prevent
```

## Step 1: Reproduction

- [ ] Can you reproduce the issue consistently?
- [ ] What is the minimum input/state to trigger it?
- [ ] Does it reproduce in all environments (dev, staging, prod)?
- [ ] Is it timing-dependent (race condition, timeout)?

## Step 2: Isolation

- [ ] Which layer does the error surface in? (UI / API / DB / External)
- [ ] Can you remove middleware/plugins to narrow the source?
- [ ] Does the issue persist with mocked dependencies?

## Step 3: Trace

- [ ] Add breakpoints in suspected code paths
- [ ] Check for unhandled promise rejections / panics
- [ ] Review recent git changes (`git log --oneline -20`)

## Step 4: Root Cause Categories

| Category | Check | Typical Fix |
|----------|-------|-------------|
| State mutation | Shared mutable state modified concurrently | Immutable updates, copy-on-write |
| Race condition | Async operations with unguarded order | Mutex, semaphore, serial queue |
| Type mismatch | Runtime type differs from expected | Input validation, zod/yup schema |
| Null reference | Accessing property of undefined | Optional chaining, null guards |
| Resource leak | Connections/handles not released | try/finally, disposal pattern |
| Configuration | Wrong env var, missing secret | Environment diff, config validation |
| Dependency | Breaking change in library update | Lock versions, review changelogs |
| Data integrity | Corrupt/stale data in store | Migration, cache invalidation |

### Domain Entity Integrity

Check these entities for state corruption or relationship violations:

- [ ] `AXISChloverConfig` (interface, 2 fields) — `generated-component.tsx`
- [ ] `AXISChloverConfig` (interface, 0 fields) — `generated-component.tsx`
- [ ] `Edge` (interface, 3 fields) — `generative-sketch.ts`
- [ ] `Node` (interface, 7 fields) — `generative-sketch.ts`
- [ ] `CancelParams` (interface, 1 fields) — `spec.types.ts`
- [ ] `CapabilityAdvertisement` (interface, 5 fields) — `spec.types.ts`
- [ ] `ClientInfo` (interface, 2 fields) — `spec.types.ts`
- [ ] `InitializeParams` (interface, 3 fields) — `spec.types.ts`
- [ ] `InitializeResult` (interface, 3 fields) — `spec.types.ts`
- [ ] `JsonRpcErrorObject` (interface, 3 fields) — `spec.types.ts`
- [ ] `JsonRpcErrorResponse` (interface, 3 fields) — `spec.types.ts`
- [ ] `ProgressParams` (interface, 3 fields) — `spec.types.ts`
- [ ] `PromptArgument` (interface, 3 fields) — `spec.types.ts`
- [ ] `PromptDefinition` (interface, 3 fields) — `spec.types.ts`
- [ ] `PromptGetParams` (interface, 2 fields) — `spec.types.ts`
- [ ] `PromptGetResult` (interface, 1 fields) — `spec.types.ts`
- [ ] `PromptMessage` (interface, 2 fields) — `spec.types.ts`
- [ ] `ResourceContent` (interface, 4 fields) — `spec.types.ts`
- [ ] `ResourceDefinition` (interface, 4 fields) — `spec.types.ts`
- [ ] `ResourceReadParams` (interface, 1 fields) — `spec.types.ts`
- [ ] `ResourceReadResult` (interface, 1 fields) — `spec.types.ts`
- [ ] `ResourcesListResult` (interface, 2 fields) — `spec.types.ts`
- [ ] `ResourceTemplate` (interface, 4 fields) — `spec.types.ts`
- [ ] `ServerInfo` (interface, 2 fields) — `spec.types.ts`
- [ ] `SessionContext` (interface, 4 fields) — `spec.types.ts`
- [ ] `StandardSchemaV1` (interface, 3 fields) — `spec.types.ts`
- [ ] `ToolCallResult` (interface, 3 fields) — `spec.types.ts`
- [ ] `ToolContentBlock` (interface, 4 fields) — `spec.types.ts`
- [ ] `ToolDefinition` (interface, 4 fields) — `spec.types.ts`
- [ ] `ToolSchema` (interface, 4 fields) — `spec.types.ts`
- [ ] `ToolsListResult` (interface, 1 fields) — `spec.types.ts`

## Step 5: Suspect Files (by coupling)

No high-coupling files detected.

## Step 6: Verification

- [ ] Does the fix resolve the original reproduction case?
- [ ] Is a new test added for this specific failure mode?

## Step 7: Prevention

- [ ] Add regression test
- [ ] Add monitoring/alerting for this failure class
- [ ] Update incident template if this is a new category
- [ ] Document root cause in team knowledge base
- [ ] ⚠️ **No CI detected** — consider adding automated checks to catch regressions
