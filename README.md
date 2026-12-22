# dyma.dev

`dyma.dev` is an Astro site deployed on Vercel. The application lives in
`apps/site` within a small pnpm workspace.

## Local development

```sh
pnpm install
pnpm dev
```

That command starts Astro on `http://localhost:3000`.

Useful checks:

```sh
pnpm lint
pnpm check
pnpm build
```

Articles live in `apps/site/content/articles/<slug>/index.md`. See
`apps/site/content/README.md` for the frontmatter schema.

## Vercel

Create the project with **Root Directory** set to `apps/site`. No environment
variables are currently required.

The default public origin is `https://www.dyma.dev`. Set `SITE_URL` at build
time to test the canonical links, sitemap and text index on another host.
Keep comparison deployments out of search with the preview host's
`X-Robots-Tag: noindex` header. The public domain should omit this header.
Analytics and Speed Insights load only when `VERCEL_ENV=production`.

## Ink assets

Run `pnpm --dir apps/site exec node scripts/optimize-ink.mjs` after changing the
rack still or Jev recordings. This requires ffmpeg. The checked-in AVIF sizes
and WebP posters keep normal builds independent of ffmpeg.

The handwriting font is a basic Latin subset. To refresh it with FontTools
and Brotli installed, run this from the repository root.

```sh
pyftsubset apps/site/node_modules/@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2 \
  --flavor=woff2 --layout-features=kern --unicodes=U+0020-007E,U+2010-201F \
  --output-file=apps/site/public/fonts/caveat-labels.woff2
```
