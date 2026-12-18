# Architecture

**Stack:** Astro 5 (static), TypeScript strict, Zod-validated content, Vitest, Cloudflare Pages git integration (sonitate.com), GitHub Actions for PR checks.

```
src/
  data/        JSON content: site, about, research, projects, publications, affiliations
  schemas.ts   Zod schemas, the single source of truth for content shape
  lib/content/ the only code that reads content (ContentSource interface + files source)
  layouts/ components/ pages/ styles/
public/        files copied as-is (posters, favicon, robots, redirects, /admin editor)
scripts/       verify-dist.mjs (post-build checks), export-content.mjs (JSON/SQL export)
tests/         Vitest: content validation, architecture rule, export
```

## Decisions

1. **Astro, not a SPA framework.** Content site; no client JavaScript at all.
2. **Content separated from presentation.** Adding a paper = adding an entry to a JSON list.
3. **Validation in CI.** Bad content fails the build, not production.
4. **Legacy URLs preserved.** `research_page.html`, `lak26_poster*.html` redirect to new locations.
5. **Privacy by default.** No trackers or external requests on the main site; no contact data
   stored in the repo unless added deliberately to `site.json`.
6. **Accessibility.** Semantic landmarks, skip link, visible focus, reduced-motion and dark-mode support.

## Roadmap ideas

Publications list with BibTeX, CV page (PDF in `public/`), talks/posters collection, blog.
