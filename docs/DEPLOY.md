# Deploying to Cloudflare Pages (sonitate.com)

The repository is connected to Cloudflare Pages. Every push is built and deployed by Cloudflare:

- push to a branch or open a pull request → a **preview** deployment with its own temporary address
- merge to `main` → **production** at https://sonitate.com

## Build settings (Cloudflare → Workers & Pages → your project → Settings → Builds)

| Setting                | Value                                                      |
| ---------------------- | ---------------------------------------------------------- |
| Production branch      | `main`                                                     |
| Build command          | `npm run ci`                                               |
| Build output directory | `dist`                                                     |
| Node version           | 20 (read from `.nvmrc`; or set variable `NODE_VERSION=20`) |

`npm run ci` runs formatting, type check, tests, the build and the output checks, so **a failing
check stops the deploy** and the previous version stays live. GitHub Actions runs the same command
on pull requests for a second opinion.

## Domain

Pages project → Custom domains: `sonitate.com` and `www.sonitate.com`. Add a redirect rule from
`www` to the apex (Rules → Redirect Rules).

## Retire the old GitHub Pages site

Repo → Settings → Pages: switch the source off so `sonitate.github.io` stops serving the old version.

## Access rule for the editor (recommended)

`/admin/` already needs your GitHub token to save anything. To hide it entirely, add this rule
(Zero Trust → Access → Applications → Add → Self-hosted):

- Application domain: `sonitate.com`, path `admin*`
- Policy: **Allow**, include **Emails** → your own email address only
- Session duration: 24 hours

Free for up to 50 users. Cloudflare then asks for an emailed one-time code before `/admin/` loads.

## Later: moving content to a database (Cloudflare D1)

See `docs/decisions/0001-content-access-layer.md`. In short: `npm run export:content`, then

```bash
npx wrangler d1 create sonitate-content
npx wrangler d1 execute sonitate-content --remote --file=export/seed.sql
```

bind the database to the Pages project (Settings → Bindings → D1, variable name `DB`), write
`src/lib/content/d1.ts`, and change one line in `src/lib/content/index.ts`.

## Privacy

Use Cloudflare's built-in server-side analytics only. Do not enable Web Analytics JavaScript if you
want the site to stay script-free.
