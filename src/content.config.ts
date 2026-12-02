import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Her koleksiyonda içerikler dil klasörlerinde durur:
//   src/content/projects/tr/ornek-proje.md
//   src/content/projects/en/ornek-proje.md
// Aynı dosya adı, iki dildeki sürümleri birbirine bağlar (dil değiştirici bunu kullanır).

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      category: z.enum(['baraj', 'golet', 'sulama', 'taskin', 'hidroloji', 'diger']),
      status: z.enum(['tasarim', 'devam', 'tamamlandi']),
      client: z.string().optional(), // İşveren, ör. DSİ 5. Bölge Müdürlüğü
      location: z.string().optional(), // İl / ilçe
      year: z.number().int().optional(),
      scope: z.array(z.string()).default([]), // Üstlenilen işler
      // Serbest teknik büyüklükler: { label: 'Depolama hacmi', value: '12,4 hm³' }
      metrics: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(0), // Büyük sayı önce gelir
      draft: z.boolean().default(false),
    }),
});

const products = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tagline: z.string(),
      summary: z.string(),
      status: z.enum(['gelistiriliyor', 'beta', 'yayinda']),
      platforms: z.array(z.string()).default([]), // Web, Windows, AutoCAD eklentisi...
      features: z.array(z.string()).default([]),
      // Yan kutudaki bilgi satırları: { label: 'Sürüm', value: '0.9.0' }
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Ekran görüntüleri galerisi; tıklanınca büyür.
      screenshots: z.array(z.object({ src: image(), caption: z.string() })).default([]),
      // Site içindeki deneme sürümü sayfası; varsa ürünün ana düğmesi buraya gider.
      trialUrl: z.string().optional(),
      // Site içi kaynaklar: kullanım kılavuzu, sürüm notları gibi.
      resources: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
      links: z
        .object({
          demo: z.url().optional(),
          docs: z.url().optional(),
          download: z.url().optional(),
        })
        .default({}),
      order: z.number().default(0),
      draft: z.boolean().default(false),
    }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      summary: z.string(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

// Teknik yazılar: src/content/yazilar/tr/*.md (İngilizceler en/ altında).
// Formüller $…$ ve $$…$$ ile yazılır, derlemede KaTeX'le dizilir.
const yazilar = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/yazilar' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Yazının ilgili olduğu ürün sayfası, sonunda tanıtım kutusu olarak gösterilir.
      product: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

// Programların çevrimiçi kılavuzları: src/content/kilavuz/<ürün>/*.md. Dosyalar scripts/kilavuz-aktar.mjs ile programın
// yardımından üretilir; elle değiştirilmez.
const kilavuz = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/kilavuz' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    kimlik: z.string(),
    kaynak: z.string(),
  }),
});

export const collections = { projects, products, news, kilavuz, yazilar };
