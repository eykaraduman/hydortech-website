// Programların yardımını sitenin çevrimiçi kılavuzuna aktarır.
//
//   node scripts/kilavuz-aktar.mjs <ürün> [kaynak]        (npm run kilavuz -- <ürün>)
//
// Ürünler ve öntanımlı kaynakları:
//   presiyometre  ../presiyometre.dsi/docs/yardim            (konu başına bir .md, ön bilgili)
//   kutu-menfez   ../sap2000.eklenti/KutuMenfezNet           (src/KutuMenfez.App/Varliklar/yardim.md, "# " başına bir konu)
//   yatay-sondaj  ../sap2000.eklenti/YataySondajNet          (src/YataySondaj.App/Yardim/YataySondaj-Yardim.html, <h2> başına bir konu)
//   hepsi         üçü sırayla, öntanımlı kaynaklarla
//
// Çıktı: src/content/kilavuz/<ürün>/*.md (ve gorseller/), src/data/kilavuz-surum.json içinde ürünün satırı.
//
// Ortak kurallar:
// - Konular arası bağlantılar sitenin adreslerine çevrilir (/yazilim/<ürün>/kilavuz/<konu>/).
// - DUZELTMELER: kaynakta birebir bulunmalıdır; bulunamazsa yardım değişmiş demektir ve betik
//   hiçbir şey yazmadan durur.
// - SITE_DUZELTMELERI: sitenin yardımdan ayrıldığı yerler (ör. deneme süresi), bütün ürünlerde
//   aktarımdan sonra uygulanır; DUZELTMELER gibi kaynakta birebir bulunmalıdır.
// - YASAK: çıktıda kalmaması gereken ifadeler. Presiyometre'de kurum adı geçmez. Yatay Sondaj'da
//   hesap yöntemi DSİ HY-01 R02 yönergesinin adıyla anılır; bu olgusal bir ad olduğu için serbesttir.
// - Program sürümü projenin .csproj ya da Directory.Build.props dosyasındaki <Version>'dan okunur.
//
// Çıktı dosyaları üretilir; elle değiştirmeyin, değişikliği yardımda ya da burada yapın.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { trSlug } from '../src/lib/rehype-tr-slug.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SURUM_DOSYASI = path.join(ROOT, 'src/data/kilavuz-surum.json');

// Her konu: { dosya (kaynak adı), ad (çıktı adı = adres), baslik, sira, govde }
// Her aktarıcı { konular, sekiller: [kaynak yolu, çıktı adı][], surum, ad } döndürür ya da hata listesine yazar.

const URUNLER = {
  presiyometre: { ad: 'Presiyometre', kaynak: '../presiyometre.dsi/docs/yardim', aktar: presiyometre },
  'kutu-menfez': { ad: 'Kutu Menfez Statik', kaynak: '../sap2000.eklenti/KutuMenfezNet', aktar: kutuMenfez },
  'yatay-sondaj': { ad: 'Yatay Sondaj', kaynak: '../sap2000.eklenti/YataySondajNet', aktar: yataySondaj },
};

// [ürün, konu (k.dosya), aranan, yerine]. Sitede deneme süresi bir haftadır.
const SITE_DUZELTMELERI = [
  ['presiyometre', '50-lisans.md', 'Program ilk açılıştan sonra 30 gün', 'Program ilk açılıştan sonra bir hafta'],
  ['kutu-menfez', 'yardim.md # Lisans', 'Program kurulduktan sonra 30 gün', 'Program kurulduktan sonra bir hafta'],
  ['yatay-sondaj', 'YataySondaj-Yardim.html#baslarken', 'Deneme süresi (30 gün)', 'Deneme süresi (bir hafta)'],
  ['yatay-sondaj', 'YataySondaj-Yardim.html#lisans', '30 gün deneme süresiyle', 'bir hafta deneme süresiyle'],  // Yatay Sondaj: eski SAP2000 eklentisinin yöntemi (sabit mesnetli halka, Marston, Excel raporu)
  // sitede anılmaz (kullanıcı kararı, 2026-12-23). YASAK listesi kalıntıyı yakalar.
  ['yatay-sondaj', "YataySondaj-Yardim.html#genel", "<p>İki hesap yöntemi vardır:</p>\n<ul>\n  <li><b>DSİ HY-01 R02 (2023)</b>: Yatay Sondaj Projeleri Örnek Hesap Yönergesi. Yeni projeler bu yöntemle başlar.</li>\n  <li><b>Eski yönerge (SAP2000 eklentisi)</b>: Eski SAP2000 v15 eklentisinin yöntemi. Eski projeleri yeniden\n    üretmek için korunmuştur, ileride kaldırılacaktır.</li>\n</ul>\n", "<p>\n  Hesap, DSİ HY-01 R02 (2023) Yatay Sondaj Projeleri Örnek Hesap Yönergesinin yöntemiyle yapılır.\n</p>\n"],
  ['yatay-sondaj', "YataySondaj-Yardim.html#genel", "Her iki yöntemin sonuçları", "Sonuçlar"],
  ['yatay-sondaj', "YataySondaj-Yardim.html#yontem", "### Eski yönerge (SAP2000 eklentisi)\n\n<ul>\n  <li>Halka sabit mesnetlerle tutulur (<i>Restraints1</i> ya da <i>Restraints2</i>), dolgu yükü Marston yöntemiyle\n    hesaplanır ve analiz doğrusaldır.</li>\n  <li>Excel raporu yalnız bu yöntemde vardır; şablon bu yöntemin hesabına göre hazırlanmıştır.</li>\n</ul>", ""],
  ['yatay-sondaj', "YataySondaj-Yardim.html#girdiler", " (DSİ: 1, 2 ya da 4; eski yöntem: n)", " (1, 2 ya da 4)"],
  ['yatay-sondaj', "YataySondaj-Yardim.html#girdiler", " Eski yöntemde 0 girilirse W ve n'den hesaplanır.", ""],
  ['yatay-sondaj', "YataySondaj-Yardim.html#girdiler", "### Mesnetler (eski yöntem)\n\n<p>\n  Analiz düzlemde yapıldığından yalnız yatay (T1), düşey (T3) ve dönme (R2) serbestlikleri etkilidir.\n  <b>Restraints1</b> tepe-taban ve yan düğümleri, <b>Restraints2</b> 17 ve 21 numaralı düğümleri tutar.\n  \"Varsayılanı\" düğmeleri eklentinin değerlerini geri getirir. Restraints2 seçilip hiçbir serbestlik tutulmazsa\n  model kararsız olur ve hesap hata verir.\n</p>\n\n", ""],
  ['yatay-sondaj', "YataySondaj-Yardim.html#girdiler", " Varsayılanlar Excel şablonundaki değerlerdir;\n  krokisi PDF raporundadır.", "\n  Krokisi PDF raporundadır."],
  ['yatay-sondaj', "YataySondaj-Yardim.html#girdiler", "Excel ve PDF raporlarının", "PDF raporunun"],
  ['yatay-sondaj', "YataySondaj-Yardim.html#kisayollar", "  <tr><td><kbd>Ctrl</kbd>+<kbd>E</kbd></td><td>Excel raporu oluştur (eski yöntem)</td></tr>\n", ""],
  ['yatay-sondaj', "YataySondaj-Yardim.html#raporlar", "### Excel raporu (yalnız eski yöntem)\n\n<p>\n  <b>Dosya › Excel raporu oluştur</b> (<kbd>Ctrl</kbd>+<kbd>E</kbd>) eski eklentinin Excel şablonunu doldurur.\n  Şablon eski yöntemin hesabına göre hazırlandığından DSİ yönteminde bu komut kapalıdır; DSİ'de PDF raporunu kullanın.\n</p>\n", ""],
  ['yatay-sondaj', "YataySondaj-Yardim.html#raporlar", "(Excel, PDF görüntüleyici)", "(ör. PDF görüntüleyici)"],
  ['yatay-sondaj', "YataySondaj-Yardim.html#sorunlar", "  <tr><td>\"Model kararsız\" hatası (eski yöntem).</td><td>Seçili mesnet düzeninde (Restraints1 ya da Restraints2) en az bir yatay ve bir düşey serbestliği tutun ya da \"varsayılanı\" düğmesine basın.</td></tr>\n", ""],
  ['yatay-sondaj', "YataySondaj-Yardim.html#sorunlar", "  <tr><td>Excel raporu komutu kapalı.</td><td>Excel raporu yalnız eski yöntemde vardır. DSİ yönteminde PDF raporunu kullanın.</td></tr>\n", ""],
  ['yatay-sondaj', "YataySondaj-Yardim.html#tahkikler", "\n### Eski yöntem\n\n<table>\n  <tr><th>Tahkik</th><th>Ne karşılaştırılır</th></tr>\n  <tr><td>Gerilme</td><td>En büyük gerilme ile σ<sub>emn</sub> = akma gerilmesi / 1,667.</td></tr>\n  <tr><td>Deformasyon</td><td>D<sub>maks</sub> ile %3 ØD<sub>k</sub>.</td></tr>\n  <tr><td>Et kalınlığı</td><td>P<sub>itme</sub> = 1,2·μ·ΣP·L<sub>k</sub> ile borunun eksenel kapasitesi.</td></tr>\n  <tr><td>Burkulma</td><td>P<sub>itme</sub> ile P<sub>burk</sub> = π²·E·I / L<sub>k</sub>².</td></tr>\n  <tr><td>Zımbalama</td><td>P<sub>itme</sub> ile V<sub>pr</sub> = γ·f<sub>ctd</sub>·u·d. Kanat açıklığı x, ØD<sub>k</sub>'den küçük olmalıdır.</td></tr>\n  <tr><td>İzolatör</td><td>DSİ yöntemindeki iki koşulun aynısı.</td></tr>\n</table>\n", "\n"],
  ['yatay-sondaj', "YataySondaj-Yardim.html#ekran", " kaydet; Excel raporu, PDF raporunu", " kaydet; PDF raporunu"],
  ['yatay-sondaj', "YataySondaj-Yardim.html#ekran", "\n    Seçilen yönteme göre yalnız o yöntemde kullanılan gruplar görünür.", ""],
];

const secim = process.argv[2];
if (!secim || !(secim in URUNLER || secim === 'hepsi')) {
  console.error(`Kullanım: node scripts/kilavuz-aktar.mjs <${Object.keys(URUNLER).join('|')}|hepsi> [kaynak]`);
  process.exit(1);
}
const isler = secim === 'hepsi' ? Object.keys(URUNLER) : [secim];
let basarisiz = false;
for (const urun of isler) {
  const kaynak = path.resolve(ROOT, (secim !== 'hepsi' && process.argv[3]) || URUNLER[urun].kaynak);
  if (!calistir(urun, kaynak)) basarisiz = true;
}
process.exit(basarisiz ? 1 : 0);

function calistir(urun, kaynak) {
  const tanim = URUNLER[urun];
  const hatalar = [];
  const fail = (m) => hatalar.push(m);
  if (!fs.existsSync(kaynak)) {
    console.error(`${tanim.ad}: kaynak bulunamadı: ${kaynak}`);
    return false;
  }
  const BASE = `/yazilim/${urun}/kilavuz/`;
  const sonuc = tanim.aktar({ kaynak, BASE, fail });
  const siteDuz = SITE_DUZELTMELERI.filter(([u]) => u === urun).map(([, ...d]) => d);
  for (const k of sonuc.konular) k.govde = duzelt(k.dosya, k.govde, siteDuz, fail);
  for (const [d] of siteDuz) if (!sonuc.konular.some((k) => k.dosya === d)) fail(`Site düzeltmesinin konusu bulunamadı: ${d}`);

  for (const [desen, aciklama] of sonuc.yasak ?? []) {
    for (const k of sonuc.konular) {
      const satir = k.govde.split('\n').find((s) => desen.test(s));
      if (satir) fail(`${k.dosya}: çıktıda yasak ifade kaldı (${aciklama}):\n    ${satir.trim()}`);
    }
  }
  for (const [yol] of sonuc.sekiller) if (!fs.existsSync(yol)) fail(`Şekil bulunamadı: ${yol}`);
  if (!sonuc.surum) fail('Program sürümü okunamadı.');

  if (hatalar.length) {
    console.error(`${tanim.ad}: aktarım durduruldu, hiçbir dosya yazılmadı:\n`);
    for (const h of hatalar) console.error('  - ' + h);
    return false;
  }

  const OUT = path.join(ROOT, 'src/content/kilavuz', urun);
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  if (sonuc.sekiller.length) fs.mkdirSync(path.join(OUT, 'gorseller'), { recursive: true });

  const yaml = (s) => JSON.stringify(s);
  for (const k of sonuc.konular) {
    const on = [
      '---',
      `# Bu dosya scripts/kilavuz-aktar.mjs ile ${tanim.ad} yardımından üretilir. Elle değiştirmeyin.`,
      `title: ${yaml(k.baslik)}`,
      `order: ${k.sira}`,
      `kimlik: ${yaml(k.kimlik ?? k.ad)}`,
      `kaynak: ${yaml(k.dosya)}`,
      '---',
      '',
    ].join('\n');
    fs.writeFileSync(path.join(OUT, `${k.ad}.md`), on + k.govde.trim() + '\n');
  }
  for (const [yol, ad] of sonuc.sekiller) fs.copyFileSync(yol, path.join(OUT, 'gorseller', ad));

  const surumler = fs.existsSync(SURUM_DOSYASI) ? JSON.parse(fs.readFileSync(SURUM_DOSYASI, 'utf8')) : {};
  surumler[urun] = { surum: sonuc.surum, aktarim: new Date().toISOString().slice(0, 10) };
  fs.writeFileSync(SURUM_DOSYASI, JSON.stringify(surumler, null, 2) + '\n');

  console.log(`${tanim.ad}: ${sonuc.konular.length} konu, ${sonuc.sekiller.length} şekil aktarıldı (sürüm ${sonuc.surum}).`);
  if (sonuc.duz?.size) {
    console.log('  Sitede karşılığı olmayan, düz metne çevrilen bağlantılar:');
    for (const [ad, n] of sonuc.duz) console.log(`    ${ad}  ×${n}`);
  }
  return true;
}

function surumOku(...dosyalar) {
  for (const d of dosyalar) {
    if (!fs.existsSync(d)) continue;
    const m = fs.readFileSync(d, 'utf8').match(/<Version>([^<]+)<\/Version>/);
    if (m) return m[1];
  }
  return null;
}

function duzelt(dosya, metin, duzeltmeler, fail) {
  for (const [d, aranan, yerine] of duzeltmeler) {
    if (d !== dosya) continue;
    if (!metin.includes(aranan)) {
      fail(`${dosya}: düzeltilecek metin bulunamadı (yardım değişmiş olabilir):\n    ${JSON.stringify(aranan)}`);
      continue;
    }
    metin = metin.split(aranan).join(yerine);
  }
  return metin;
}

// ---------------------------------------------------------------- Presiyometre
// Kaynak: konu başına bir .md (ön bilgide kimlik, baslik, sirano). Kurum adı nötrleştirilir.
function presiyometre({ kaynak, BASE, fail }) {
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

  const surum = surumOku(path.join(kaynak, '../../Directory.Build.props'));
  const dosyalar = fs.readdirSync(kaynak).filter((f) => /^\d+-.+\.md$/.test(f)).sort();
  const konular = dosyalar
    .map((dosya) => {
      const metin = fs.readFileSync(path.join(kaynak, dosya), 'utf8').replace(/\r\n/g, '\n');
      const fm = metin.match(/^---\n([\s\S]*?)\n---\n/);
      if (!fm) {
        fail(`${dosya}: ön bilgi yok`);
        return null;
      }
      const alan = (ad) => fm[1].match(new RegExp(`^${ad}:\\s*(.+)$`, 'm'))?.[1].trim();
      const kimlik = alan('kimlik');
      return { dosya, kimlik, ad: kimlik.replace(/\./g, '-'), baslik: alan('baslik'), sira: Number(alan('sirano')), govde: metin.slice(fm[0].length) };
    })
    .filter(Boolean);

  const adlar = new Map(konular.map((k) => [k.kimlik, k.ad]));
  const duz = new Map();
  const sekiller = new Set();
  for (const k of konular) {
    let g = duzelt(k.dosya, k.govde, DUZELTMELER, fail);
    g = g.replace(/^\s*# .+\n+/, ''); // sayfa başlığı ön bilgiden gelir
    g = g.replace(/(!?)\[([^\]]+)\]\(([^)\s]+)\)/g, (tum, unlem, yazi, hedef) => {
      if (unlem) {
        if (hedef.startsWith('gorseller/')) sekiller.add(hedef.slice('gorseller/'.length));
        return tum;
      }
      if (hedef.startsWith('#') || /^https?:/.test(hedef)) return tum;
      const m = hedef.match(/^([a-z0-9.-]+)\.html(#.*)?$/);
      if (!m) return tum;
      const [, ad, parca = ''] = m;
      if (adlar.has(ad)) return `[${yazi}](${BASE}${adlar.get(ad)}/${parca})`;
      duz.set(`${ad}.html`, (duz.get(`${ad}.html`) ?? 0) + 1);
      return yazi;
    });
    k.govde = g;
  }
  return {
    konular,
    surum,
    duz,
    sekiller: [...sekiller].map((s) => [path.join(kaynak, 'gorseller', s), s]),
    // ".pdsi" programın proje dosyası uzantısıdır, kalır.
    yasak: [
      [/DS[İI]/, 'kurum adı'],
      [/\bdsi\b/i, 'kurum adı'],
    ],
  };
}

// ---------------------------------------------------------------- Kutu Menfez Statik
// Kaynak: tek yardim.md; "# Başlık" her konuyu başlatır. Programın gösterim biçimi
// X_{alt} ve X^{üst} sitede <sub>/<sup> olur.
function kutuMenfez({ kaynak, BASE }) {
  const dosya = 'src/KutuMenfez.App/Varliklar/yardim.md';
  const metin = fs.readFileSync(path.join(kaynak, dosya), 'utf8').replace(/\r\n/g, '\n');
  const surum = surumOku(path.join(kaynak, 'src/KutuMenfez.App/KutuMenfez.App.csproj'), path.join(kaynak, 'Directory.Build.props'));

  // Sıra numarasının onlar basamağı kılavuzdaki grubu belirler (src/data/urunler.ts).
  const GRUP = {
    Başlarken: 0, 'Proje dosyaları': 1, Girdiler: 2, Sonuçlar: 3, 'PDF raporu': 4, "SAP2000'e aktarma": 5,
    'Hesap yöntemi': 10, 'Betonarme tasarım kuralları': 11, 'Depremli durum': 12,
    Kısayollar: 20, Lisans: 21, 'Sorun giderme': 22,
  };
  const parcalar = metin.split(/^# /m).filter((p) => p.trim());
  const konular = parcalar.map((p) => {
    const [ilk, ...geri] = p.split('\n');
    const baslik = ilk.trim();
    return { dosya: `yardim.md # ${baslik}`, ad: trSlug(baslik), baslik, sira: GRUP[baslik] ?? 90, govde: geri.join('\n') };
  });
  const basliklar = new Map(konular.map((k) => [k.baslik, k.ad]));

  for (const k of konular) {
    let g = k.govde;
    // Alt ve üst simgeler: G_{x,alt} → G<sub>x,alt</sub>, ^{1/3} → <sup>1/3</sup>
    g = g.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>');
    // Terim: sitede "guse" (program yardımı da "vute"den "guse"ye geçiyor)
    g = g.replace(/Vute/g, 'Guse').replace(/vute/g, 'guse');
    // ".$2k" sitede formül sanılmasın
    g = g.replace(/\$/g, '\\$');
    // "Konu adı" biçimindeki göndermeler bağlantı olur.
    g = g.replace(/"([^"\n]+)"/g, (tum, ad) => (basliklar.has(ad) && basliklar.get(ad) !== k.ad ? `[${ad}](${BASE}${basliklar.get(ad)}/)` : tum));
    k.govde = g;
  }
  return { konular, surum, sekiller: [], yasak: [[/Barsu|BarSu|MİMPAŞ/i, 'kurum adı']] };
}

// ---------------------------------------------------------------- Yatay Sondaj
// Kaynak: tek HTML kılavuz; her <h2 id="…"> bir konu. Gövde HTML olarak kalır, <h3>'ler
// Markdown başlığına çevrilir (sitede bağlantı kimliği alsınlar).
function yataySondaj({ kaynak, BASE, fail }) {
  const klasor = path.join(kaynak, 'src/YataySondaj.App/Yardim');
  const dosya = 'YataySondaj-Yardim.html';
  const html = fs.readFileSync(path.join(klasor, dosya), 'utf8').replace(/\r\n/g, '\n');
  const surum = surumOku(path.join(kaynak, 'src/YataySondaj.App/YataySondaj.App.csproj'), path.join(kaynak, 'Directory.Build.props'));

  const main = html.slice(html.indexOf('<main>') + 6, html.indexOf('<footer>'));
  const GRUP = {
    genel: 0, baslarken: 1, ekran: 2, proje: 3,
    yontem: 10, girdiler: 11, tahkikler: 12,
    sekmeler: 20, raporlar: 21, sap: 22,
    lisans: 30, kisayollar: 31, sorunlar: 32,
  };
  const parcalar = main.split(/(?=<h2 id=")/).filter((p) => p.startsWith('<h2'));
  const konular = parcalar.map((p) => {
    const m = p.match(/^<h2 id="([^"]+)">\s*\d+\.\s*([^<]+)<\/h2>/);
    const [, kimlik, baslik] = m;
    return { dosya: `${dosya}#${kimlik}`, kimlik, ad: trSlug(baslik), baslik: baslik.trim(), sira: GRUP[kimlik] ?? 90, govde: p.slice(m[0].length) };
  });
  // Sitede tek yöntem anlatıldığı için başlık tekil; adres (hesap-yontemleri) korunur.
  for (const k of konular) if (k.kimlik === 'yontem' && k.baslik === 'Hesap yöntemleri') k.baslik = 'Hesap yöntemi';
  const adlar = new Map(konular.map((k) => [k.kimlik, k.ad]));
  const sekiller = new Set();

  for (const k of konular) {
    let g = k.govde;
    g = g.replace(/<!--[\s\S]*?-->/g, '');
    g = g.replace(/^<h3>([^<]+)<\/h3>$/gm, '\n### $1\n');
    g = g.replace(/href="#([a-z0-9-]+)"/g, (tum, id) => (adlar.has(id) ? `href="${BASE}${adlar.get(id)}/"` : tum));
    // <figure> Markdown görseline döner; Astro görseli işler (boyut, biçim).
    g = g.replace(
      /<figure>\s*<img src="([^"]+)" alt="([^"]*)">\s*<figcaption>([\s\S]*?)<\/figcaption>\s*<\/figure>/g,
      (_tum, src, alt, alti) => {
        sekiller.add(src);
        return `\n![${alt}](./gorseller/${src})\n\n*${alti.trim()}*\n`;
      },
    );
    if (/<img /.test(g)) fail(`${k.dosya}: <figure> dışında görsel var; aktarıcı bunu işlemiyor.`);
    // Ham HTML bloğu boş satırda biter; ardından gelen girintili satırlar kod sanılmasın.
    g = g.replace(/\n{3,}/g, '\n\n');
    k.govde = g;
  }
  return {
    konular,
    surum,
    sekiller: [...sekiller].map((s) => [path.join(klasor, s), s]),
    yasak: [
      [/Barsu|BarSu|MİMPAŞ/i, 'kurum adı'],
      [/eski (yöntem|yönerge|eklenti)|eklentisi|Marston|Restraints|Excel/i, 'eski SAP2000 eklentisinin yöntemi'],
    ],
  };
}
