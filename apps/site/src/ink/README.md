# INK

INK is a small kit for illustrated writing. Start with a sheet of warm paper,
a headline and one drawing that helps tell the story. A sketch of the idea,
a diagram of how it works or a close-up of the real object all fit.

## Use it in another site

Copy this directory into `src/ink/` and own the copy. The CSS works on its
own. The four Astro components use relative imports and take plain props.
There is no registry, build plugin or client framework to install.

- For an existing UI, import [tokens.css](tokens.css) alone. It provides the
  palette, font stacks and spot colors without changing the layout.
- For a full page, import [ink.css](ink.css) once. It includes the tokens,
  global element defaults, focus and selection styles, the paper texture
  ([stock.svg](stock.svg)), type, shell and long-form prose. It resets links,
  buttons, lists and headings, and uses `body::after` for the grain.
- For the original type, copy the site's `public/fonts/` into the host's
  public directory, import [fonts.css](fonts.css), and install and import
  `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`.
  Keep font license files with their assets. Otherwise supply your own
  faces or use the fallback stacks.
- Paper is light by default. Set `data-theme="dark"` on `<html>` before
  first paint for dark paper. The host owns preference storage and controls.

### Tailwind v4

To use INK with a host's Tailwind utilities, import [tailwind.css](tailwind.css)
in the host's global stylesheet. It loads the tokens and maps them to utilities
without the page reset or texture. The inline theme lets `text-spot` resolve the
nearest story's color. Use the full `ink.css` entry for the original Astro layout.

```css
@import 'tailwindcss';
@import './ink/tailwind.css';
```

```html
<section data-ink="green" class="border-t border-rule bg-paper py-10 text-ink">
  <p class="font-mono text-xs uppercase tracking-wider text-spot">Sound</p>
  <h2 class="font-serif text-5xl italic">Field notes</h2>
</section>
```

This maps `font-sans`, `font-serif`, `font-mono` and `accent` across the host.
Rename any conflicting theme keys when merging into an existing design system.

### Astro

A minimal Astro example for `src/pages/index.astro` follows. The same
structure works inside a layout that already loads the styles.

```astro
---
import '../ink/ink.css';
import Artwork from '../ink/Artwork.astro';
import Story from '../ink/Story.astro';
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>Field notes</title>
  </head>
  <body>
    <main class="ink-shell">
      <h1 class="ink-title">Field notes</h1>
      <section aria-labelledby="instruments">
        <h2 class="ink-label" id="instruments">Instruments</h2>
        <ol>
          <li>
            <Story
              label="Sound"
              headline="Drawing a sine wave"
              href="#wave"
              summary="One turn of a wheel traces one cycle."
              ink="blue"
            >
              <Artwork>
                <svg viewBox="0 0 560 400" role="img" aria-label="One cycle of a sine wave">
                  <path d="M20 200H540" stroke="currentColor" opacity=".35" />
                  <path d="M20 200C110 -8 190 -8 280 200S450 408 540 200"
                    fill="none" stroke="currentColor" stroke-width="3" />
                </svg>
              </Artwork>
            </Story>
          </li>
        </ol>
      </section>
      <article class="ink-prose" id="wave">
        <h2>One revolution</h2>
        <p>Mark a point on the rim and plot its height as the wheel turns.</p>
      </article>
    </main>
  </body>
</html>
```

## Composing a page

| Part | Treatment |
| --- | --- |
| Sheet | Use `.ink-shell` for the shared left edge. It caps at 1200px, widens to 90% at 1000px and leaves 20px gutters at 700px and below. |
| Hierarchy | Use Cormorant Garamond at medium weight for tight headlines and short introductions. Set section titles in italic with `.ink-title`. Let one phrase dominate. |
| Reading | Use `.ink-prose` for the 680px Geist reading column. It handles Markdown links, lists, code, tables and captioned `.article-media` figures. |
| Details | Use Geist Mono for navigation and dates (`.ink-meta`) and small uppercase labels (`.ink-label`). Reserve Caveat (`--ink-hand`) for marks on drawings. |
| Structure | Give major sections a 1px `--ink-text` rule and separate stories with `--ink-rule`. Leave space around the drawing. Skip card backgrounds, shadows and pill badges. |
| Color | Set type in `--ink-text` on `--ink-paper`. Use `--ink-faded` for secondary text. Save bright `--ink-accent` for the focal shape, annotations and interaction cues. |
| Spot ink | Choose one `data-ink` per story. Orange is the default, green and blue are alternatives. Use `--ink-spot` for the label, illustration and hover. All three change with the paper. |

## Components

- [Story](Story.astro) renders an `h3` with a stretched headline link. Put
  each story in its own `li` under an `h2`. Artwork alternates sides on even
  rows and stacks above the copy at 700px. Omit the slot for a text-only
  story. `action` changes the primary cue. `featured={{ href, label }}` adds
  a separately clickable external link. Keep interactive controls out of the art.
- [Artwork](Artwork.astro) passes the spot color to its children. Draw with
  `currentColor`, label informative artwork and keep the finished frame visible
  by default. For optional animation add `data-animated` to the child and scope
  motion to `:global([data-play])` inside a reduced-motion-safe media query.
  The wrapper starts playback at 25% visibility and resets on exit.
- [LinkGroup](LinkGroup.astro) takes a navigation `label` and a `links` array.
  Each entry has `href`, `label` and an optional `icon` from [options.ts](options.ts).
  These destinations open in a new tab.
- [Icon](Icon.astro) draws a decorative stroke icon by `name` at `size` (18px
  by default). Give the containing link or button an accessible name.

Keep the kit independent of routes, content collections, analytics and site
identity. Extend it when a pattern needs to travel. Keep experiments with
their page until the reusable part is clear.
