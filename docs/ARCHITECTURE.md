# Architecture

**Stack:** Astro 5 (static), TypeScript strict, Zod-validated content, Vitest, Cloudflare Pages git integration (sonitate.com), GitHub Actions for PR checks.

```
src/
  data/        JSON content (site, about, timeline, skills)
  content/     Markdown collections (projects, publications)
  schemas.ts   Zod schemas, the single source of truth for content shape
  content.config.ts  wires schemas to Astro collections
  lib/         small pure helpers (unit tested)
  layouts/ components/ pages/ styles/ scripts/
public/        files copied as-is (posters, favicon, robots, legacy redirects)
scripts/verify-dist.mjs   post-build checks (titles, one h1, internal links, legacy URLs)
tests/         Vitest: schema validation + helper tests
```

## Decisions

1. **Astro, not a SPA framework.** Content site; zero JS needed. The only script is optional
   progressive enhancement (reveal-on-scroll, nav highlight).
2. **Content separated from presentation.** Adding a paper = adding one Markdown file.
3. **Validation in CI.** Bad content fails the build, not production.
4. **Legacy URLs preserved.** `research_page.html`, `lak26_poster*.html` redirect to new locations.
5. **Privacy by default.** No trackers or external requests on the main site; no contact data
   stored in the repo unless added deliberately to `site.json`.
6. **Accessibility.** Semantic landmarks, skip link, visible focus, reduced-motion and dark-mode support.

## Roadmap ideas

Publications list with BibTeX, CV page (PDF in `public/`), talks/posters collection, blog.
