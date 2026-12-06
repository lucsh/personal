# luc.sh

Lucas Del Pozzi’s personal homepage, built with Next.js and styled-components.

## Development

Use Node `24.22.2` (`nvm use`) and Yarn `1.22.22`. Install the exact dependencies
with `yarn install --frozen-lockfile`, then run `yarn dev`. `yarn build` creates
the static site in `out/`. `yarn start` serves that export at localhost:3000
using Python 3; production hosting still serves static files directly.
Development assets use `.next-dev/`, separate from production's `.next/`, so
building the site does not interrupt an active local preview.

The site uses Next.js 16.4.4, React 19.3.1, and styled-components 6.6.0.
Styled-components SSR uses the built-in Next.js compiler. Static export runs
during `next build` through `output: "export"`; there is no separate `next export`.
Production and preview builds share `.next/` as their build cache, so run them
sequentially. Their exported files remain separate in `out/` and `.preview/site/`.

## Design

The responsive homepage preserves the original profile and contact links. The
cube uses Bayer dithering with gently interpolated 3D rotation and face lighting.
It follows the desktop pointer and responds to touch on the illustration, while
preserving vertical scrolling. Reduced-motion preferences disable the movement.
Animation frames stop once the cube settles. A static SVG remains as a fallback
without JavaScript; regenerate it with `python3 scripts/generate-dither.py`.

Colors are defined in `theme/globalStyle.js`. Page sections live in `componets/`.

## Unlisted Hostinger preview

Run `node scripts/build-preview.js` with the compatible build runtime to export
an isolated preview into `.preview/site/`. Its random base path is stored in
`.preview/release.json` and reused for subsequent preview builds. Both are
ignored by Git. Upload the contents only into the matching subfolder of the
verified `luc.sh` document root; do not sync them into the homepage directory.

The preview includes `noindex` metadata, an `.htaccess` with `X-Robots-Tag`,
no-store caching, disabled directory listings, and a no-referrer policy. It also
contains an explicit `robots.txt`, but search engines consult the domain-root
robots file, so the metadata/header are the effective indexing controls.
The preview is unlisted, not password-protected. A normal build without
`NEXT_PUBLIC_SITE_BASE_PATH` remains suitable for the production domain root.

## Production release

Use Node `24.22.2` (`.nvmrc`) and Yarn `1.22.22` (`.yarn-version`), with
`yarn install --frozen-lockfile`. Next.js is pinned to `16.4.4`.
Build with `node scripts/build-release.js`; this exports to `out/`, configures
asset caching, and rejects preview paths or noindex metadata in the exported HTML.

Set `PERSONAL_DEPLOY_HOST`, `PERSONAL_DEPLOY_USER`, `PERSONAL_DEPLOY_PORT`,
`PERSONAL_DEPLOY_KEY`, and `PERSONAL_DEPLOY_PATH` in your shell, or copy
`.env.example` to the gitignored `.env` and fill it in once. The destination
is restricted to the verified `luc.sh` document root in the SSH user's home.

Run `bash scripts/deploy-hostinger.sh --dry-run` to review uploads. From a clean,
committed checkout, `bash scripts/deploy-hostinger.sh --deploy` backs up the
existing site files, stages the export outside the web root, uploads assets,
then replaces HTML using rename. It preserves unrelated files and old hashed
assets and never uses `--delete` on the document root.

The command prints the release directory under `~/site-releases/luc-sh/`
and records it in ignored `.release/latest-remote.txt`. Each release includes a
`rollback.sh`, `previous-site.tar.gz`, the source commit, and a checksummed new
artifact. Run that release's `rollback.sh` over SSH to restore the previous site.

Production exports include `_next/static/.htaccess` to cache versioned JS/CSS
for one year on Hostinger (requires `mod_headers` and `.htaccess` overrides).
The rule does not change HTML, public SVG caching, or the preview's no-store
policy. After deployment, verify a generated JS URL returns
`Cache-Control: public, max-age=31536000, immutable`.

The original November 2 PageSpeed report scored 100 in all main categories,
but flagged legacy JavaScript in Next.js 10. The framework upgrade uses modern
browser targets. `lib/browser-polyfills.js` replaces Next's module shim through
Turbopack: ES2019–2022 features are native in the supported browsers
(Chrome/Edge/Firefox 111+, Safari 16.4+), while `URL.canParse` retains its
feature-detected fallback. The separate `nomodule` bundle stays intact.
`node scripts/check-polyfills.cjs` checks fallback behavior and fingerprints the
upstream shim; builds fail if a Next update changes it, requiring a review.
