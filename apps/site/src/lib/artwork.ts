import type { AstroComponentFactory } from 'astro/runtime/server/index.js';

const artwork = import.meta.glob<AstroComponentFactory | undefined>(
  '../../content/articles/*/Artwork.astro',
  { eager: true, import: 'default' },
);

export function getArtwork(id: string) {
  return artwork[`../../content/articles/${id}/Artwork.astro`];
}
