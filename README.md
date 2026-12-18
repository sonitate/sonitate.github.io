# sonitate.github.io

Personal academic portfolio, built with [Astro](https://astro.build) (static output) and deployed to GitHub Pages.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run ci         # format check, type check, tests, build, output checks
```

Requires Node 20+ (`.nvmrc`).

## Adding or changing content

All content lives in plain files; no component code needs touching.

| What                          | Where                                                     |
| ----------------------------- | --------------------------------------------------------- |
| Name, tagline, footer, links  | `src/data/site.json`                                      |
| About paragraphs              | `src/data/about.json`                                     |
| Career timeline               | `src/data/timeline.json`                                  |
| Skill groups                  | `src/data/skills.json`                                    |
| Portfolio cards               | `src/content/projects/*.md`                               |
| Publications / research pages | `src/content/publications/*.md` → `/research/<file-name>` |
| Static files (posters, PDFs)  | `public/`                                                 |

Add a new project or publication by copying a template from `docs/templates/` into `src/content/`. Fields are validated
(`src/schemas.ts`), so a typo fails `npm run ci` instead of breaking the live site.
Social/contact links go in `site.json` → `links` (empty by default, so nothing is shown).

## Workflow

1. Branch from `main` (`content/…`, `feat/…`, `fix/…`).
2. Make the change, run `npm run ci`.
3. Open a pull request. CI runs the same checks.
4. Merge to `main` → GitHub Actions builds and deploys automatically.

Commits follow [Conventional Commits](https://www.conventionalcommits.org) (`content:`, `feat:`, `fix:`, `docs:`, `chore:`).

## One-time GitHub setting

Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Privacy

No analytics, trackers, cookies, or third-party scripts or fonts on the main site. Do not commit
contact details, identifiers, or unpublished data. See `docs/ARCHITECTURE.md`.

The conference posters in `public/posters/` are kept as originally authored; they load Google Fonts
and html2canvas from CDNs.
