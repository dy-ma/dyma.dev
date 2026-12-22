import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({
    base: './content/articles',
    pattern: '*/index.md',
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      headline: z.string().min(1),
      project: z.string().min(1),
      date: z.coerce.date(),
      summary: z.string().min(1),
      published: z.boolean(),
      action: z.string().min(1).default('Read the story'),
      ink: z.enum(['orange', 'green', 'blue']).default('orange'),
      explorer: z.literal('homelab').optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      imageCaption: z.string().optional(),
      links: z
        .array(
          z.object({
            label: z.string().min(1),
            href: z.url(),
            featured: z.boolean().optional(),
            icon: z.enum(['github', 'x', 'website']).optional(),
          }),
        )
        .max(4)
        .optional(),
    }),
});

export const collections = { articles };
