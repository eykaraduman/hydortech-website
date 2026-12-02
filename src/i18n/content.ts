import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './ui';

type Name = 'projects' | 'products' | 'news' | 'yazilar';

// Taslaklar yalnız `npm run dev` sırasında görünür, yayına çıkmaz.
const showDrafts = import.meta.env.DEV;

export function slugOf(entry: { id: string }): string {
  return entry.id.split('/').slice(1).join('/');
}

export function langOf(entry: { id: string }): Lang {
  return entry.id.split('/')[0] as Lang;
}

export async function getLocalized<N extends Name>(name: N, lang: Lang) {
  const all = (await getCollection(name)) as CollectionEntry<N>[];
  return all.filter(
    (e) => langOf(e) === lang && (showDrafts || !(e.data as { draft: boolean }).draft),
  );
}

export async function getProjects(lang: Lang) {
  const list = await getLocalized('projects', lang);
  return list.sort((a, b) => b.data.order - a.data.order || (b.data.year ?? 0) - (a.data.year ?? 0));
}

export async function getProducts(lang: Lang) {
  const list = await getLocalized('products', lang);
  return list.sort((a, b) => b.data.order - a.data.order);
}

export async function getNews(lang: Lang) {
  const list = await getLocalized('news', lang);
  return list.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getYazilar(lang: Lang) {
  const list = await getLocalized('yazilar', lang);
  return list.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// Bir içeriğin öteki dildeki karşılığı var mı?
export async function hasTranslation(name: Name, slug: string, lang: Lang) {
  const list = await getLocalized(name, lang);
  return list.some((e) => slugOf(e) === slug);
}
