# Deploying to Cloudflare Pages (sonitate.com)

The site is static. GitHub Actions runs the checks, then uploads `dist/` to Cloudflare Pages.
Nothing is deployed if a check fails.

## One-time setup

1. **Create the Pages project.** Cloudflare dashboard → Workers & Pages → Create → Pages →
   _Direct upload_. Name it `sonitate` (must match `--project-name` in `.github/workflows/ci.yml`).
   Upload any placeholder file; the first real deploy replaces it.
2. **Create an API token.** My Profile → API Tokens → Create Token → template
   _Edit Cloudflare Workers_ or a custom token with **Account → Cloudflare Pages → Edit**.
   Note your **Account ID** (right sidebar of the dashboard home).
3. **Add GitHub secrets.** Repo → Settings → Secrets and variables → Actions:
   `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Never commit these.
4. **Connect the domain.** Pages project → Custom domains → add `sonitate.com` (and `www.sonitate.com`).
   If the domain's DNS is on Cloudflare this is automatic. Add a redirect rule from `www` to the
   apex domain (Rules → Redirect Rules).
5. **Merge to `main`.** The workflow deploys. Check the Actions tab if it doesn't.

## Retire the old GitHub Pages site

Repo → Settings → Pages: if Source is still set, switch it off so the old address stops serving the
previous version. (Optional: keep the `sonitate.github.io` repo name; it no longer matters.)

## Access rule for the editor (recommended)

`/admin/` already needs your GitHub token to save anything. To hide it entirely, add this rule
(Zero Trust → Access → Applications → Add → Self-hosted):

- Application domain: `sonitate.com`, path `admin*`
- Policy: **Allow**, include **Emails** → your own email address only
- Session duration: 24 hours

Free for up to 50 users. Cloudflare then asks for an emailed one-time code before `/admin/` loads.

## Privacy settings worth turning on

Cloudflare dashboard → Analytics: use the built-in server-side analytics only; do not add Web
Analytics JavaScript if you want the site to stay script-free.
