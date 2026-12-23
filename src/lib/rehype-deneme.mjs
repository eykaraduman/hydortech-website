// Markdown içindeki deneme sürümü bağlantıları (/yazilim/<ürün>/deneme/, /en/software/<ürün>/trial/):
// site.denemeAcik false iken bağlantı, görünür ama tıklanamayan bir <span>'a çevrilir (Sätteri hast eklentisi).
import { site } from '../config/site.ts';

export const DENEME = /^\/(yazilim\/[^/]+\/deneme|en\/software\/[^/]+\/trial)\/?(#.*)?$/;

export default function denemeBaglantilari() {
  return {
    name: 'deneme-baglantilari',
    element: {
      filter: ['a'],
      visit(node) {
        if (site.denemeAcik) return;
        const href = String(node.properties?.href ?? '');
        if (!DENEME.test(href)) return;
        return {
          type: 'element',
          tagName: 'span',
          properties: {
            className: ['link-kapali'],
            ariaDisabled: 'true',
            title: href.startsWith('/en/') ? 'Coming soon' : 'Yakında',
          },
          children: node.children,
        };
      },
    },
  };
}
