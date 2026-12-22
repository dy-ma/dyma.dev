# Articles

Each article is a self-contained directory under `content/articles`. Its
`index.md` file supplies both the article page and the metadata used by the
home page. The build discovers these directories
automatically, so adding a normal article does not require a TypeScript edit.

```text
content/articles/
  article-slug/
    index.md
    hero.png
    another-image.png
```

The directory name becomes the URL slug. Astro validates the frontmatter as a
typed content collection, and invalid records fail the build.

Required frontmatter:

- `headline`, `project`, `date`, and `summary`
- `published`: `true` to include the article in listings, `false` to keep it
  unlisted while leaving its direct URL available for previews

Published articles appear in the sitemap and plain-text project index at
`/llms.txt`, and newest first under “Things I’ve made”. Unlisted articles
keep their `noindex` directive and stay out of both indexes. Each entry
uses its summary as the introduction. A minimal entry works with just text.

```yaml
---
headline: Building a fog machine
project: Halloween
date: 2026-10-31
summary: I wanted the fog to stay on the ground.
published: true
---
```

Write the article below the second `---`. Optional `ink` values are `orange`
(default), `green`, and `blue`. The `action` field customizes the default “Read
the story” label. To add a second action, set `featured: true` on one of the
project links below.

The homepage and article header use the article image by default. For a custom
illustration, put an `Artwork.astro` component beside `index.md`. It takes the
place of the image in both locations and inherits the selected ink as
`currentColor`. Give an informative SVG a `role="img"` and an `aria-label`.
For motion, set `data-animated` on the illustration and scope CSS animations
under `:global([data-play])`. The wrapper gets that attribute on entering the
viewport, except when the reader prefers reduced motion. The default state
should show the finished illustration.

The rack entry uses `explorer: homelab` to open the interactive tour. Its
Markdown body introduces the rack. The adjacent `hardware.ts` file holds the
component names, notes, diagram positions, and model part codes. The notes
use native disclosure elements so they work without JavaScript or WebGL.

An optional hero image uses `image` and `imageAlt`; `imageCaption` is optional.
Astro reads the dimensions from the source file and generates responsive image
variants. Put the image beside `index.md` and reference it relatively:

```yaml
image: ./hero.png
imageAlt: A pig monitoring a server rack
imageCaption: Transfer supervision in progress.
```

Ordinary Markdown images in the article body can also use local paths such as
`![A transfer diagram](./diagram.png)`. Local image references are resolved at
build time and emitted as static assets.

Optional project links appear as prominent actions beneath the article title.
Each link needs a `label` and absolute `href`; `icon` can be `github`, `x`, or
`website`. Up to four links can be added:

```yaml
links:
  - label: View the source
    href: https://github.com/example/project
    icon: github
```

External links in article Markdown open in a new tab and receive an external-link
indicator automatically.

`published: false` is an unlisted preview, not an access-control mechanism.
Anyone with its direct URL can read it. Unlisted article pages emit `noindex`
metadata.
