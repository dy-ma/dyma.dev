import { satteri } from '@astrojs/markdown-satteri';
import vercel from '@astrojs/vercel';
import { defineConfig } from 'astro/config';
import { hastExternalLinks } from './src/lib/hast-external-links';

const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === 'seatbelt';

export default defineConfig({
  site: process.env.SITE_URL || 'https://www.dyma.dev',
  output: 'server',
  adapter: vercel(),
  markdown: {
    processor: satteri({
      hastPlugins: [hastExternalLinks],
    }),
  },
  session: false,
  vite: {
    server: isCodexSeatbeltSandbox
      ? { watch: { useFsEvents: false, usePolling: true } }
      : undefined,
  },
});
