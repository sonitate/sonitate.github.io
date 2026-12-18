# 0001. All content is read through one access layer

**Status:** accepted · 2026-12-18

## Context

Content (publications, projects, timeline, skills, profile) currently lives in Markdown and JSON
files in git. We may later want it in a database such as Cloudflare D1, or behind a CMS API.

## Decision

Pages, layouts and components never read content storage. They call `content.*` from
`src/lib/content`, an interface (`ContentSource`) that returns plain, validated, already-sorted data
with Markdown bodies as strings. `files.ts` is today's implementation.

**The rule:** only `src/lib/content/**` may import `astro:content` or open `src/data/*` and
`src/content/*`. `tests/architecture.test.ts` fails CI if any page, layout or component breaks it.

## Moving to a database later

1. `npm run export:content` writes `export/content.json` and `export/seed.sql` (one generic
   `content` table: collection, id, JSON data, Markdown body).
2. Create the D1 database, import `seed.sql` (commands in `docs/DEPLOY.md`).
3. Add `src/lib/content/d1.ts` implementing `ContentSource`; change one line in `index.ts`.
4. Point the `/admin` editor at the new store (or replace it). No page changes.

## Consequences

- Switching storage is one new file plus one line.
- The static site keeps working with no database until then.
- Slightly more code than reading collections inside pages.
