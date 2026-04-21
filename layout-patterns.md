# Layout Patterns — AXIS Chlover

Generated: 2026-04-21T04:03:18.637Z

## Project Overview

AXIS Chlover is a library built with Markdown. It contains 94 files across 1 top-level directories. It defines 31 domain models.

## Page Layout Architecture

Standard layout structure for Markdown projects:

- **Shell Layout**: Navigation + main content area + footer
- **Split Layout**: Sidebar + content pane
- **Centered Layout**: Single-column centered content (forms, auth)

## Layout Components

| Layout | Use Case | Contains |
|--------|----------|----------|
| RootLayout | All pages | Theme provider, global nav, font loading |
| DashboardLayout | Authenticated views | Sidebar, breadcrumbs, user menu |
| AuthLayout | Login/signup | Centered card, minimal chrome |
| MarketingLayout | Public pages | Hero nav, CTA footer, social proof |
| SettingsLayout | User settings | Tab nav, form sections |

## Responsive Breakpoints

| Breakpoint | Width | Layout Behavior |
|------------|-------|-----------------|
| Mobile | < 640px | Single column, stacked |
| Tablet | 640–1024px | Collapsible sidebar |
| Desktop | > 1024px | Full multi-column |

## Route-to-Layout Mapping

No routes detected — define layout mapping as routes are added.

## Grid System

```css
/* Standard 12-column grid */
.grid-layout {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: var(--space-4, 16px);
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--space-4, 16px);
}
```

## Detected Layout Files

| File | Exports |
|------|---------|
| `layout-patterns.md` | default |
| `poster-layouts.md` | default |
