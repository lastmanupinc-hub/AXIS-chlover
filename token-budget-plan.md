# Token Budget Plan — AXIS Chlover

Generated: 2026-04-21T04:03:18.639Z

## Project Token Profile

| Metric | Value |
|--------|-------|
| Total LOC | 8,494 |
| Total Files | 94 |
| Est. Total Tokens | 38,223 |
| Avg Tokens/File | 407 |

## Token Budget by Language

| Language | LOC | Tokens | % of Budget |
|----------|-----|--------|-------------|
| Markdown | 3,875 | 17,438 | 45.6% |
| JSON | 3,240 | 14,580 | 38.1% |
| YAML | 682 | 3,069 | 8.0% |
| TypeScript | 427 | 1,922 | 5.0% |
| CSS | 270 | 1,215 | 3.2% |

## Context Window Allocation

| Model | Context Window | Repo Fits | Recommended Strategy |
|-------|---------------|-----------|----------------------|
| GPT-4o | 128K | ✅ Yes | Full repo context |
| Claude 3.5 Sonnet | 200K | ✅ Yes | Full repo context |
| Claude Opus 4 | 200K | ✅ Yes | Full repo context |
| Gemini 1.5 Pro | 1000K | ✅ Yes | Full repo context |

## Budget Allocation Strategy

### Recommended Context Packing Order

1. **System prompt + instructions** (~500 tokens)
2. **Architecture summary** (~800 tokens)
3. **Relevant file contents** (variable)
4. **Type definitions** (~200 tokens per interface)
5. **Test context** (~300 tokens per test file)
6. **User query** (~100 tokens)

### Cost Optimization Rules

1. **Never send the entire repo** when a subset suffices
2. **Prioritize type definitions** over implementation details
3. **Include test files** only when debugging test failures
4. **Trim comments and blank lines** from context (saves ~15% tokens)
5. **Cache repeated context** across multi-turn conversations

## Daily Budget Estimates

| Operation | Input | Output | Daily | Monthly Cost (GPT-4o) |
|-----------|-------|--------|-------|----------------------|
| Code review (1 file) | 1,500 | 500 | 10 | $1.93 |
| Feature implementation | 3,480 | 2,000 | 5 | $3.16 |
| Bug investigation | 4,280 | 1,500 | 3 | $1.70 |
| Domain model change (31 models) | 7,440 | 2,500 | 2 | $1.92 |
| Documentation | 2,000 | 1,500 | 2 | $0.88 |

> Token estimates derived from detected project signals: routes, hotspots, domain models, and average file size.

## Source-Verified Token Estimate

- Source files scanned: 94
- Total source lines: 11,108
- Estimated tokens: ~49,986
