# SEO Rules — AXIS Chlover

> SEO guidelines for a library built with Markdown

## Project Overview

AXIS Chlover is a library built with Markdown. It contains 94 files across 1 top-level directories. It defines 31 domain models.

## Meta Tags & Head

- Every page MUST have a unique `<title>` (50–60 chars)
- Every page MUST have a unique `<meta name="description">` (120–160 chars)
- Use canonical URLs: `<link rel="canonical" href="...">` on every page
- Add `<meta name="robots" content="index, follow">` for public pages
- Add `<meta name="viewport" content="width=device-width, initial-scale=1">`

## Rendering Strategy

- Ensure server-rendered HTML is sent for crawlable pages
- Avoid JavaScript-only rendering for content pages

## Structured Data (JSON-LD)

- Add JSON-LD structured data to key pages
- Use `@type: WebSite` on the homepage
- Use `@type: WebApplication` or `@type: SoftwareApplication` for SaaS products
- Use `@type: BreadcrumbList` for navigation hierarchy
- Validate with [Google Rich Results Test](https://search.google.com/test/rich-results)

## Domain Models as Content Entities

These domain models represent structured content — mapping them to schema types increases indexability:

| Model | Kind | Fields | Suggested Schema Type |
|-------|------|--------|-----------------------|
| `AXISChloverConfig` | interface | 2 | WebPage |
| `AXISChloverConfig` | interface | 0 | WebPage |
| `Edge` | interface | 3 | WebPage |
| `Node` | interface | 7 | WebPage |
| `CancelParams` | interface | 1 | WebPage |
| `CapabilityAdvertisement` | interface | 5 | WebPage |
| `ClientInfo` | interface | 2 | WebPage |
| `InitializeParams` | interface | 3 | WebPage |
| `InitializeResult` | interface | 3 | WebPage |
| `JsonRpcErrorObject` | interface | 3 | WebPage |
| `JsonRpcErrorResponse` | interface | 3 | WebPage |
| `ProgressParams` | interface | 3 | WebPage |
| `PromptArgument` | interface | 3 | WebPage |
| `PromptDefinition` | interface | 3 | WebPage |
| `PromptGetParams` | interface | 2 | WebPage |

## Contact & Support Page SEO

- Use `ContactPage` schema with `areaServed`, `availableLanguage`, and `contactType` properties
- Include response time expectation in meta description (e.g. "We respond within 24 hours")
- `mailto:` and `tel:` links must have `aria-label` attributes for crawlability
- Contact forms should not be gated behind auth — allow discovery by crawlers
- Support/help pages: add FAQ schema (`FAQPage`) if content is Q&A format
- Feedback pages: `noindex` if form-only with no unique content value

## Technical SEO

- Ensure `robots.txt` exists at site root
- Generate and submit `sitemap.xml`
- Use clean, descriptive URLs — avoid query parameters for content pages
- Implement proper 301 redirects for moved pages
- Set appropriate cache headers for static assets
- Ensure `<img>` tags have `alt` attributes
- Ensure `<a>` tags have descriptive text (avoid "click here")
- Keep page load time under 3 seconds (Core Web Vitals)

## Accessibility (SEO Impact)

- Use semantic HTML (`<header>`, `<main>`, `<nav>`, `<article>`, `<footer>`)
- Use heading hierarchy (`h1` > `h2` > `h3`) — one `h1` per page
- Provide `aria-label` for interactive elements without visible text

## Detected SEO Files

- `export-manifest.yaml` (87 lines)
- `server-manifest.yaml` (331 lines)

## SEO File Contents

### `export-manifest.yaml`

```yaml
# Export Manifest
# Project: AXIS Chlover
# Generated: 2026-04-21T03:52:22.704Z

manifest:
  project: "AXIS Chlover"
  version: "1.0"
  total_artifacts: 4

  artifacts:
    - id: generative-sketch
      file: generative-sketch.ts
      type: code
      format: typescript
      description: Force-directed graph animation
      exports:
        - format: html
          resolution: 1920x1080
          self_contained: true
        - format: mp4
... (67 more lines)
```

### `server-manifest.yaml`

```yaml
# MCP Server Manifest
# Project: AXIS Chlover
# Generated: 2026-04-21T03:52:22.849Z
# Summary: AXIS Chlover is a library built with Markdown. It contains 94 files across 1 top-level directories. It defines 30 domain models.

server:
  name: "AXIS Chlover-mcp-server"
  version: "1.0.0"
  description: "MCP server for AXIS Chlover project integration"
  protocol: "mcp"
  transport: "stdio"

  capabilities:
    tools: true
    resources: true
    prompts: true

  tools:
    - name: analyze_project
      description: Run full project analysis and return context map
... (311 more lines)
```
