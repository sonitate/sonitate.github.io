# 0002. One-page site with all content in JSON

**Status:** accepted · 2026-12-18

## Context

The site must present a PhD researcher to supervisors, conference contacts, collaborators and
lecturers testing the curriculum-mapping tool: calm, minimal, mobile-friendly, static.

## Decision

- One page, sections in this order: header, About, Research (thesis, pipeline, contributions),
  Projects, Publications and presentations, Affiliations, Contact.
- All content lives in `src/data/*.json`, validated by `src/schemas.ts`, read only through
  `src/lib/content` (see 0001).
- Contact details (email, profile links) are optional. The Contact section and the header links
  appear only when filled in. Photo is optional.
- No JavaScript, no external fonts or trackers.

## Consequences

Old multi-page content (timeline, skills, role cards) was removed from the UI; it remains in git history.
