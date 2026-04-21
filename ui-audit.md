# UI Audit — AXIS Chlover

Generated: 2026-04-21T04:03:18.638Z

## Project Overview

AXIS Chlover is a library built with Markdown. It contains 94 files across 1 top-level directories. It defines 31 domain models.

## UI Stack Summary

| Aspect | Detected |
|--------|----------|
| UI Frameworks | None detected |
| Styling | CSS/SCSS |
| TypeScript | Yes |
| UI Libraries | None detected |
| Total Routes | 0 |
| Entry Points | 0 |

## Accessibility Checklist

| Requirement | Status | Notes |
|-------------|--------|-------|
| Semantic HTML | ⚠️ Verify | Check for div-soup vs proper heading hierarchy |
| ARIA labels | ⚠️ Verify | Interactive elements need aria-label/aria-describedby |
| Keyboard navigation | ⚠️ Verify | Tab order, focus management, skip links |
| Color contrast | ⚠️ Verify | 4.5:1 ratio for text, 3:1 for large text |
| Screen reader | ⚠️ Verify | Test with VoiceOver/NVDA |
| Focus indicators | ⚠️ Verify | Visible focus rings on all interactive elements |
| Alt text | ⚠️ Verify | All images need descriptive alt attributes |

## Performance Audit

| Metric | Target | How to Measure |
|--------|--------|----------------|
| LCP (Largest Contentful Paint) | < 2.5s | Lighthouse, Web Vitals |
| FID (First Input Delay) | < 100ms | Lighthouse, Web Vitals |
| CLS (Cumulative Layout Shift) | < 0.1 | Lighthouse, Web Vitals |
| Bundle size | < 250KB gzip | Build output |
| Image optimization | WebP/AVIF | Check image formats |
| Font loading | font-display: swap | Verify CSS |

## Component Coverage

No page routes detected — add routes to populate component coverage.

## Audit Score

**Overall UI Readiness: 60/100**

| Factor | Score |
|--------|-------|
| Framework detection | 0 |
| Styling system | 0 |
| TypeScript | +10 |
| UI component library | 0 |
| Route coverage | 0 |

## Detected UI Components

| Component | Exports | Lines |
|-----------|---------|-------|
| `dashboard-widget.tsx` | export const dashboardData = ... | 34 |
| `generated-component.tsx` | export interface AXISChloverConfig { ... }, export function createAXISChlover(config: AXISChloverConfig) { ... } | 32 |

## Detected Style Files

- `theme.css` (348 lines)
