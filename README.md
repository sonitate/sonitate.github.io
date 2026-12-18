# sonitate.github.io

Personal academic portfolio, built with [Astro](https://astro.build) (static output) and deployed to Cloudflare Pages at https://sonitate.com.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run ci         # format check, type check, tests, build, output checks
```

Requires Node 20+ (`.nvmrc`).

## Adding or changing content

All content is in plain JSON files in `src/data/`; no component code needs touching.

| What                                             | File                               |
| ------------------------------------------------ | ---------------------------------- |
| Name, role, tagline, email, photo, profile links | `src/data/site.json`               |
| About text                                       | `src/data/about.json`              |
| Thesis, pipeline steps, contributions            | `src/data/research.json`           |
| Projects (demo and code links)                   | `src/data/projects.json`           |
| Publications and presentations (grouped by year) | `src/data/publications.json`       |
| Affiliations                                     | `src/data/affiliations.json`       |
| Photo, PDFs, posters                             | `public/files/`, `public/posters/` |

Email and profile links are empty by default, so nothing private is published. Fill `email`,
`photo` and `links` in `site.json` (or in `/admin`) and the header links and the Contact section appear.
To publish the demo, add `{ "label": "Live demo", "href": "https://mapping.sonitate.com" }` to the
project's `links`. Fields are validated (`src/schemas.ts`), so a typo fails `npm run ci` instead of
breaking the live site.

## Edit in the browser (no code)

Open `https://sonitate.com/admin/` (or `/admin/` on the local dev server), choose **Sign in with token**, and paste a GitHub fine-grained personal access token limited to this repository with **Contents: read and write**. Edit the thesis, projects with demo/code links, publications, affiliations and profile links in forms. Saving commits to `main`; CI runs the checks and deploys only if they pass.

The token stays in your browser and is never stored in the repo. The editor script loads from unpkg.com on the `/admin/` page only.

## Rule: content only through `src/lib/content`

Pages and components must not read content files directly. They use `content` from
`src/lib/content`, so the storage can move to a database (e.g. Cloudflare D1) by writing one new
implementation. CI enforces this. `npm run export:content` produces a JSON and SQL export for the
move. Details: `docs/decisions/0001-content-access-layer.md`.

## Workflow

1. Branch from `main` (`content/…`, `feat/…`, `fix/…`).
2. Make the change, run `npm run ci`.
3. Open a pull request. CI runs the same checks.
4. Push → Cloudflare Pages builds a preview. Merge to `main` → production at sonitate.com. The Cloudflare build runs `npm run ci`, so failing checks block the deploy.

Commits follow [Conventional Commits](https://www.conventionalcommits.org) (`content:`, `feat:`, `fix:`, `docs:`, `chore:`).

## Deployment

See `docs/DEPLOY.md` for the Cloudflare build settings, domain and editor access rule.

## Privacy

No analytics, trackers, cookies, or third-party scripts or fonts on the main site. Do not commit
contact details, identifiers, or unpublished data. See `docs/ARCHITECTURE.md`.

The conference posters in `public/posters/` are kept as originally authored; they load Google Fonts
and html2canvas from CDNs.
