// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import trHeadingIds from './src/lib/rehype-tr-slug.mjs';

// Alan adı kesinleşince burayı güncelleyin.
const SITE = 'https://www.hydortech.com.tr';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // Başlık kimlikleri Türkçe harfleri sadeleştirir: "İş akışı" → #is-akisi
  markdown: {
    processor: satteri({ hastPlugins: [trHeadingIds] }),
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR', en: 'en-US' } },
    }),
  ],
});
