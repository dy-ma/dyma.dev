# Repository guide

This is Dylan's personal site. The pnpm workspace has one Astro app in
`apps/site`. Vercel deploys that directory. No credentials are needed to
build it. Paths below are relative to `apps/site` unless stated otherwise.

## Working with INK

Read the [INK guide](apps/site/src/ink/README.md) before changing UI.
The existing home page, stories and articles are the design reference.
Preserve the composition when refactoring. For new work, start with the
type hierarchy, a single illustration and fine rules on a shared sheet.

- [Tokens](apps/site/src/ink/tokens.css) own both palettes, all four font
  roles and the spot inks. Use `--ink-text` for reading, `--ink-accent` for
  graphic emphasis and `--ink-spot` within a `data-ink` story. Keep each
  spot legible in both themes. Update `src/ink/options.ts` with new ink names.
- [INK CSS](apps/site/src/ink/ink.css) owns the shell, metadata, titles,
  labels, focus, grain and article prose. `src/styles.css` imports it and
  adds this site's masthead, footer, hero and About layout.
- `src/ink/` is copyable source. Use relative imports and plain props there.
  Keep content queries, aliases, profile data, routing and rack logic outside.
  The optional Tailwind v4 entry maps the same tokens for other projects.
  This app uses plain CSS and scoped Astro styles.
- `src/layouts/SiteLayout.astro` owns navigation, theme restoration and toggle,
  metadata and production analytics. Keep the first paint and button state
  in sync. Keep static work in Astro and progressively enhance interactions.
- `src/pages/index.astro` lists published articles newest first.
  `src/components/ProjectStory.astro` maps each entry to INK's `Story`.
  Keep the ordered list for alternating art and preserve the independent
  featured link. Article pages come from `src/pages/articles/[slug].astro`.
- `RackViewer.astro`, `RackTour.astro` and `src/lib/rack.ts` are site-specific.
  Preserve the still image, keyboard controls, native disclosures and deep
  links when changing the viewer. Keep Three.js lazy.

## Articles

Follow the [authoring guide](apps/site/content/README.md) and
[schema](apps/site/src/content.config.ts). A normal entry needs only
`content/articles/<slug>/index.md` and any local images. The directory
name is the URL slug. An optional adjacent `Artwork.astro` is discovered by
`src/lib/artwork.ts`. Give informative art an accessible name and finish
the still frame before adding motion.

`published: false` leaves a reachable, noindex page. Keep its assets and
check the direct route. The home page, sitemap and `llms.txt` use only
published entries. Check references in Markdown, scripts and dynamic imports
before removing files. Keep authoring sources out of `public/`.

## Validation and delivery

From the repository root run `pnpm lint`, `pnpm check` and `pnpm build`
before handing off a change. For setup, media commands and deployment see
the [README](README.md). Include `pnpm-lock.yaml` with dependency changes.

For presentation changes, compare the affected pages in light and dark.
Check a narrow phone, both sides of the 700px story breakpoint and a wide
desktop. Test keyboard focus, reduced motion and the no-JavaScript view.
Include the 760px tour breakpoint for rack work. For kit changes, confirm
the guide's example still works without the site's imports.

Keep generated `.astro`, `dist`, `.vercel`, `.turbo` and root `outputs/`
out of Git. Use short semantic branch names such as `feat/article-links`
or `fix/mobile-layout`. Changes reach `main` through pull requests.
