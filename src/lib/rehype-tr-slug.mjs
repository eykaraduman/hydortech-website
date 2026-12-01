// Markdown başlıklarına Türkçe harfleri sadeleştirilmiş kimlik verir (Sätteri hast eklentisi):
// "Çizelgeyi dosyadan aktarma" → "cizelgeyi-dosyadan-aktarma", "İş akışı" → "is-akisi".
// Presiyometre yardımındaki başlık bağlantıları aynı kuralla yazılmıştır; kılavuz
// sayfalarındaki #bağlantılar bu sayede doğru başlığa gider. Astro'nun kendi kimlik
// eklentisi, kimliği önceden verilmiş başlığa dokunmaz.

const MAP = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };

export function trSlug(text) {
  return text
    .toLocaleLowerCase('tr')
    .replace(/[çğıöşüâîû]/g, (c) => MAP[c])
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s-]+/g, '-');
}

// Her Markdown belgesi için yeniden çağrılır; aynı başlık ikinci kez geçerse -1, -2 eklenir.
export default function trHeadingIds() {
  const seen = new Map();
  return {
    name: 'tr-heading-ids',
    element: {
      filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      visit(node, ctx) {
        if (typeof node.properties?.id === 'string') return;
        const base = trSlug(ctx.textContent(node)) || 'baslik';
        const n = seen.get(base) ?? 0;
        seen.set(base, n + 1);
        ctx.setProperty(node, 'id', n ? `${base}-${n}` : base);
      },
    },
  };
}
