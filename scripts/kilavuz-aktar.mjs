// Presiyometre yardımını sitenin çevrimiçi kılavuzuna aktarır.
//
//   node scripts/kilavuz-aktar.mjs [yardım klasörü] [Directory.Build.props]
//
// Öntanımlı kaynak: ../presiyometre.dsi/docs/yardim
// Çıktı:            src/content/kilavuz/*.md, src/content/kilavuz/gorseller/*.png,
//                   src/data/kilavuz-surum.json
//
// Yaptıkları:
// - Konular arası bağlantıları sitenin adreslerine çevirir (kalibrasyon.genel.html →
//   /yazilim/presiyometre/kilavuz/kalibrasyon-genel/). Programın kendi ürettiği
//   sayfalara (formüller, abaklar, örnekler) giden bağlantılar sitede olmadığı için
//   düz metne döner.
// - Kurum adını nötrleştirir (DUZELTMELER). Her düzeltme kaynakta birebir bulunmalıdır;
//   bulunamazsa yardım metni değişmiş demektir: betik hiçbir şey yazmadan durur.
// - Son denetim: çıktıda DSİ adı kalırsa durur.
// - Yalnız konuların kullandığı şekilleri kopyalar.
//
// Çıktı dosyaları üretilir; elle değiştirmeyin, değişikliği yardımda ya da burada yapın.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.resolve(ROOT, process.argv[2] ?? '../presiyometre.dsi/docs/yardim');
const PROPS = path.resolve(ROOT, process.argv[3] ?? path.join(SRC, '../../Directory.Build.props'));
const OUT = path.join(ROOT, 'src/content/kilavuz');
const OUT_IMG = path.join(OUT, 'gorseller');
const BASE = '/yazilim/presiyometre/kilavuz/';

// [dosya, aranan, yerine] — sitede kurum adı geçmesin, örnek veri gerçek veriyi andırmasın.
const DUZELTMELER = [
  ['10-kalibrasyon-genel.md', 'Seçili deneyin DSİ deney föyü düzenindeki görünümü.', 'Seçili deneyin deney föyü düzenindeki görünümü.'],
  ['14-foy-aktarimi.md', '("FS_INK-6" yerine\n  "FS")', '("SK_AB-6" yerine\n  "SK")'],
  [
    '30-tasima-gucu.md',
    "- **Temel derinliği Df.** DSİ'nin Excel hesabı ve örnek raporlar böyle yapar.\n  Bu hesapla karşılaştırmak için kullanılır.",
    '- **Temel derinliği Df.** Yaygın Excel hesapları ve bazı örnek raporlar böyle yapar.\n  Bu hesaplarla karşılaştırmak için kullanılır.',
  ],
  [
    '40-rapor.md',
    '| DSİ sonuç raporu | Kurumun rapor biçimi, metni şablondan gelir ([Şablonlu rapor](rapor.sablon.html)) |',
    '| Şablonlu sonuç raporu | Kurum biçiminde rapor, metni düzenlenebilir şablondan gelir ([Şablonlu rapor](rapor.sablon.html)) |',
  ],
  ['40-rapor.md', 'DSİ sonuç raporunda yalnız deney logları seçilir', 'Şablonlu sonuç raporunda yalnız deney logları seçilir'],
  ['40-rapor.md', '- **Şablon.** Yalnız DSİ sonuç raporunda görünür.', '- **Şablon.** Yalnız şablonlu sonuç raporunda görünür.'],
  ['40-rapor.md', 'DSİ biçimli raporda oturma birim yük başına', 'Şablonlu raporda oturma birim yük başına'],
  ['41-sablonlu-rapor.md', '**DSİ sonuç raporu** kurumun rapor biçimindedir:', '**Şablonlu sonuç raporu** bir kurumun rapor biçimindedir:'],
  ['41-sablonlu-rapor.md', 'Rapor ekranında **DSİ sonuç raporu** seçilince', 'Rapor ekranında **Şablonlu sonuç raporu** seçilince'],
  ['41-sablonlu-rapor.md', 'Örneğin kapaktaki\n  bakanlık adı.', 'Örneğin kapaktaki\n  kurum adı.'],
  [
    '41-sablonlu-rapor.md',
    'Kopya kullanıcı klasöründe\n`Presiyometre/sablonlar/dsi-sonuc-raporu.txt` dosyasındadır,',
    'Kopya kullanıcı klasöründe\n`Presiyometre/sablonlar/` altındadır,',
  ],
  ['42-korelasyonlar.md', 'DSİ sonuç raporunda özet çizelgesi', 'Şablonlu sonuç raporunda özet çizelgesi'],
];

// Çıktıda kalmaması gerekenler. ".pdsi" programın gerçek proje dosyası uzantısıdır, kalır.
const YASAK = [/DS[İI]/, /\bdsi\b/i];

const hatalar = [];
const fail = (m) => hatalar.push(m);

if (!fs.existsSync(SRC)) {
  console.error(`Yardım klasörü bulunamadı: ${SRC}`);
  process.exit(1);
}

// Sürüm: Directory.Build.props içindeki <Version>
let surum = null;
if (fs.existsSync(PROPS)) {
  surum = fs.readFileSync(PROPS, 'utf8').match(/<Version>([^<]+)<\/Version>/)?.[1] ?? null;
}
if (!surum) fail(`Program sürümü okunamadı: ${PROPS}`);

const dosyalar = fs.readdirSync(SRC).filter((f) => /^\d+-.+\.md$/.test(f)).sort();
const konular = dosyalar.map((dosya) => {
  let metin = fs.readFileSync(path.join(SRC, dosya), 'utf8').replace(/\r\n/g, '\n');
  const fm = metin.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) {
    fail(`${dosya}: ön bilgi yok`);
    return null;
  }
  const alan = (ad) => fm[1].match(new RegExp(`^${ad}:\\s*(.+)$`, 'm'))?.[1].trim();
  return {
    dosya,
    kimlik: alan('kimlik'),
    baslik: alan('baslik'),
    sirano: Number(alan('sirano')),
    govde: metin.slice(fm[0].length),
  };
}).filter(Boolean);

const kimlikler = new Map(konular.map((k) => [k.kimlik, k.kimlik.replace(/\./g, '-')]));
const duzBaglantilar = new Map();
const sekiller = new Set();

for (const k of konular) {
  let g = k.govde;

  for (const [dosya, aranan, yerine] of DUZELTMELER) {
    if (dosya !== k.dosya) continue;
    if (!g.includes(aranan)) {
      fail(`${dosya}: düzeltilecek metin bulunamadı (yardım değişmiş olabilir):\n    ${JSON.stringify(aranan)}`);
      continue;
    }
    g = g.split(aranan).join(yerine);
  }

  // Sayfa başlığı ön bilgiden gelir; gövdedeki ilk "# Başlık" satırı atılır.
  g = g.replace(/^\s*# .+\n+/, '');

  // Bağlantılar (görseller hariç)
  g = g.replace(/(!?)\[([^\]]+)\]\(([^)\s]+)\)/g, (tum, unlem, yazi, hedef) => {
    if (unlem) {
      if (hedef.startsWith('gorseller/')) sekiller.add(hedef.slice('gorseller/'.length));
      return tum;
    }
    if (hedef.startsWith('#') || /^https?:/.test(hedef)) return tum;
    const m = hedef.match(/^([a-z0-9.-]+)\.html(#.*)?$/);
    if (!m) return tum;
    const [, ad, parca = ''] = m;
    if (kimlikler.has(ad)) return `[${yazi}](${BASE}${kimlikler.get(ad)}/${parca})`;
    duzBaglantilar.set(ad, (duzBaglantilar.get(ad) ?? 0) + 1);
    return yazi;
  });

  for (const desen of YASAK) {
    const satir = g.split('\n').find((s) => desen.test(s));
    if (satir) fail(`${k.dosya}: çıktıda yasak ifade kaldı (${desen}):\n    ${satir.trim()}`);
  }
  k.govde = g;
}

for (const s of sekiller) {
  if (!fs.existsSync(path.join(SRC, 'gorseller', s))) fail(`Şekil bulunamadı: gorseller/${s}`);
}

if (hatalar.length) {
  console.error('Aktarım durduruldu, hiçbir dosya yazılmadı:\n');
  for (const h of hatalar) console.error('  - ' + h);
  process.exit(1);
}

// Eski çıktıyı temizle, yenisini yaz
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT_IMG, { recursive: true });

const yaml = (s) => JSON.stringify(s);
for (const k of konular) {
  const on = [
    '---',
    '# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.',
    `title: ${yaml(k.baslik)}`,
    `order: ${k.sirano}`,
    `kimlik: ${yaml(k.kimlik)}`,
    `kaynak: ${yaml(k.dosya)}`,
    '---',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(OUT, `${kimlikler.get(k.kimlik)}.md`), on + k.govde.trimEnd() + '\n');
}
for (const s of sekiller) fs.copyFileSync(path.join(SRC, 'gorseller', s), path.join(OUT_IMG, s));

fs.writeFileSync(
  path.join(ROOT, 'src/data/kilavuz-surum.json'),
  JSON.stringify({ surum, aktarim: new Date().toISOString().slice(0, 10) }, null, 2) + '\n',
);

console.log(`${konular.length} konu, ${sekiller.size} şekil aktarıldı (Presiyometre ${surum}).`);
if (duzBaglantilar.size) {
  console.log('Sitede karşılığı olmayan, düz metne çevrilen bağlantılar:');
  for (const [ad, n] of duzBaglantilar) console.log(`  ${ad}.html  ×${n}`);
}
