# Prompt Diff Report — AXIS Chlover

> Before/after recommendations for prompt quality improvement

## Score Summary

| Dimension | Before | After | Delta |
|-----------|--------|-------|-------|
| Context Precision | 30/100 | 45/100 | +15 |
| Convention Compliance | 40/100 | 90/100 | +50 |
| Dependency Awareness | 70/100 | 90/100 | +20 |
| Architecture Alignment | 60/100 | 65/100 | +5 |
| Route Awareness | 80/100 | 80/100 | +0 |
| **Overall** | **56/100** | **74/100** | **+18** |

## Recommendations

### Context Precision

Project is small enough for full-context inclusion. Include all source files in prompts.

### Convention Compliance

Embed 1 detected conventions as system-level constraints in every code generation prompt.

### Dependency Awareness

Include package.json to ensure generated code uses existing dependencies.

### Architecture Alignment

No strong architecture patterns detected. Define layer boundaries to improve prompt-generated code placement.

### Route Awareness

No routes detected — route-aware prompting not applicable.

## Token Budget Guidance

Estimated full-project tokens: ~38,223

**Partial context viable.** Include:
- All source files (skip node_modules, lockfiles, build output)
- Configuration files for constraint context
- Test files relevant to current work
