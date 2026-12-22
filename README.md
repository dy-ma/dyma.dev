# dyma.dev

Dylan's portfolio and writing, built with Astro and deployed on Vercel.
The [site](apps/site/) is the only app in this pnpm workspace.

## INK

[INK](apps/site/src/ink/README.md) is the design language and the source
kit used by the site. It pairs expressive serif headlines with diagrams,
monospaced labels and a single spot color per story. The guide includes
working examples for Astro and Tailwind v4.

- **Reuse the look** by copying [`src/ink/`](apps/site/src/ink/) into a
  project. Start with [the tokens](apps/site/src/ink/tokens.css) for color
  and type alone, or take the paper texture, layouts and Astro components.
- **Add a project** with the [article guide](apps/site/content/README.md).
  The home page discovers entries and custom artwork automatically.
- **Change the site** with the [repository guide](AGENTS.md). The profile,
  masthead, interactive rack and article collection stay in the app.

## Local development

Use Node 24 to match the Vercel runtime and the pnpm version pinned in
[package.json](package.json). Run these commands from the repository root.

```sh
pnpm install
pnpm dev
```

That command starts Astro on `http://localhost:3000`.

Run these checks before handing off changes.

```sh
pnpm lint
pnpm check
pnpm build
```

Use `pnpm format` to format the app. Keep local screenshots and reports
in the ignored `outputs/` directory.

## Vercel

Create the project with **Root Directory** set to `apps/site`. No environment
variables are currently required.

The default public origin is `https://www.dyma.dev`. Set `SITE_URL` at build
time to test the canonical links, sitemap and text index on another host.
Keep comparison deployments out of search with the preview host's
`X-Robots-Tag: noindex` header. The public domain should omit this header.
Analytics and Speed Insights load only when `VERCEL_ENV=production`.

## Artwork and media

For a grayscale print, run `pnpm image:dither INPUT OUTPUT.png` with
ImageMagick installed. Use absolute paths or paths relative to `apps/site`.
Keep reusable source images in `apps/site/assets/images/`.

Run `pnpm --dir apps/site exec node scripts/optimize-ink.mjs` after changing
the rack still in `public/models/`, the Jev visualizer video or its companion
image `assets/images/jev-world-hero.png` (paths relative to `apps/site`).
This requires ffmpeg. Commit the refreshed AVIF sizes and WebP posters so
normal builds need no media tools.

The handwriting font is a basic Latin subset. To refresh it with FontTools
and Brotli installed, run this from the repository root.

```sh
pyftsubset apps/site/node_modules/@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2 \
  --flavor=woff2 --layout-features=kern --unicodes=U+0020-007E,U+2010-201F \
  --output-file=apps/site/public/fonts/caveat-labels.woff2
```
