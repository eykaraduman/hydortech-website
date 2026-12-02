// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import trHeadingIds from './src/lib/rehype-tr-slug.mjs';
import katexMath from './src/lib/katex-math.mjs';

// Sitenin tek asıl adresi. www'lu adres Cloudflare'deki yönlendirme kuralıyla buraya gelir.
const SITE = 'https://hydortech.com.tr';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // Markdown: başlık kimlikleri Türkçe harfleri sadeleştirir ("İş akışı" → #is-akisi),
  // $…$ ve $$…$$ formülleri derleme sırasında KaTeX ile dizilir.
  markdown: {
    processor: satteri({
      features: { math: true },
      mdastPlugins: [katexMath],
      hastPlugins: [trHeadingIds],
    }),
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR', en: 'en-US' } },
    }),
  ],
});
