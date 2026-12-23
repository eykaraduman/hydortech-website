# HANDOFF — HydorTech web sitesi

Son güncelleme: 2026-12-23. Bu dosya, işi devralacak oturumun nerede kalındığını,
hangi kararların neden verildiğini ve sırada ne olduğunu bilmesi içindir. Kurulum ve
günlük kullanım README.md'dedir; burada tekrarlanmaz.

## Durum özeti

- Astro 7 ile Türkçe ve İngilizce statik site. Türkçe kökte (`/hizmetler/`), İngilizce `/en/` altında.
- Site hatasız derleniyor, `astro check` temiz, iç bağlantı denetimi 2519 bağlantıda sorunsuz (2026-12-02).
- Yazılım bölümünde üç program: Presiyometre 0.9.0, Kutu Menfez Statik 2.0.0 ve Yatay Sondaj 3.0.0
  (ikisi 2026-12-02'de eklendi). Kullanıcı kararıyla (2026-12-23) üçü de **beta**, deneme süresi
  **bir hafta**. Kutu Menfez sayfasında hesap esasları PDF'i paylaşılıyor
  (`public/belgeler/kutu-menfez-hesap-esaslari.pdf`, kaynağı programın
  `belgeler/hesap-esaslari/hesap-esaslari.pdf`'i; program belgesi güncellenince elle yeniden kopyalanır).
- **Deneme sürümü isteği şimdilik kapalı** (2026-12-23): `src/config/site.ts` → `denemeAcik: false`.
  Bütün "Deneme sürümü isteyin" bağlantıları görünür ama tıklanamaz (`src/components/DenemeBaglanti.astro`,
  Markdown içindekiler için `src/lib/rehype-deneme.mjs`); deneme formunda not çıkar, gönder düğmesi
  devre dışıdır. Açmak için `true` yapılır. Her birinin ürün sayfası (TR/EN), deneme formu,
  çevrimiçi kılavuzu ve sürüm notları var. Son gönderilen commit `60aeb77`.
- Depo: https://github.com/eykaraduman/hydortech-website (özel), dal `main`.
  `site-guncellemeleri` dalı `main`'e birleştirildi, artık gereksiz (yerelde ve GitHub'da duruyor, silinebilir).
- Git kimliği: esen.yalim <esen.yalim@gmail.com> (genel git ayarından).

## Yayın ve alan adı (son denetim 2026-12-01)

**Site yayında: https://hydortech.com.tr** (geçerli SSL). Asıl adres köktür (kullanıcı kararı,
2026-12-02): `astro.config.mjs` → `SITE`; canonical, sitemap ve hreflang buna göre üretilir.
Cloudflare'de hazır şablonlar arasında yalnız "WWW to root" vardı; o kural etkin ve `www`'yu köke
301 ile yönlendiriyor. Cloudflare adresi: https://hydortech-website.ekaraduman.workers.dev

- **Cloudflare Workers** projesi `hydortech-website`, hesap `ekaraduman` (Pages değil; Cloudflare
  yeni hesabı Workers akışına aldı). GitHub `main`'e bağlı: her gönderim yeniden dağıtır. Build
  `npm run build`, deploy `npx wrangler deploy`, preview build açık. Workers akışında
  "Framework preset" yoktur; yerini `wrangler.jsonc` tutar (dist/ statik dosyalar, bulunamayan
  adreste 404 sayfası).
- **Yayında denetlenen ve sorunsuz olanlar:** ana sayfa, `/en/`, Hizmetler, Presiyometre, kılavuz,
  deneme formu, İngilizce sürüm notları (200); sitemap, favicon, og.png; `/hizmetler` →
  `/hizmetler/` (307); olmayan adres sitenin 404 sayfası (404).
- **Alan adı** `hydortech.com.tr`: Turhost'tan alındı, Cloudflare'de (Free plan) **active**.
  Nameserver'lar `vern.ns.cloudflare.com`, `sasha.ns.cloudflare.com`. DNSSEC (DS) yok.
- **Custom domain:** `www.hydortech.com.tr` ve `hydortech.com.tr` Worker'a bağlandı; ikisi de
  Cloudflare IP'lerine çözülüyor (188.114.96.7, 188.114.97.7).

### Yönlendirmeler (tamam, 2026-12-02)

- Always Use HTTPS açık: her `http://` adresi tek adımda 301 ile `https://`'ye gider.
- Redirect Rule "Redirect from WWW to root" (şablon) etkin: `https://www.…` → 301 →
  `https://hydortech.com.tr/…`, yol ve sorgu dizesi korunur. `http://www.…` iki adımda gelir.
- Kök 200, olmayan adres 404 (sitenin kendi sayfası). SSL/TLS şifreleme modu "Full".

Yeniden denetim:

```
for u in http://hydortech.com.tr/ https://www.hydortech.com.tr/ "https://www.hydortech.com.tr/hizmetler/?a=1" http://www.hydortech.com.tr/en/ https://hydortech.com.tr/yok/; do
  curl -s -o /dev/null -L --max-time 20 -w " %{http_code} %{url_effective} (%{num_redirects})   $u
" "$u"
done
```

Bu ağın yerel DNS'i bir ara kök alan adı için eski negatif yanıtı önbellekte tuttu (`curl` çıkış
kodu 6); öyle olursa `--resolve "ad:port:188.114.96.7"` ile Cloudflare IP'si elle verilir.

### Sıradaki adımlar (kullanıcıda)

3. Search Console'da URL denetimiyle `https://hydortech.com.tr/` ve `/en/` için dizine ekleme
   isteği (kullanıcıya söylendi; yapılıp yapılmadığı bilinmiyor). Birkaç gün sonra Sayfalar raporu.

### Google Search Console (tamam, 2026-12-02)

"Alan adı" türünde mülk `hydortech.com.tr`; sahiplik DNS TXT kaydıyla
(`google-site-verification=…`) doğrulandı. Bu kayıt silinmemeli. Site haritası tam adresle
gönderildi: `https://hydortech.com.tr/sitemap-index.xml` (alan adı mülkünde yalnız dosya adı
kabul edilmiyor). `public/robots.txt` tarama izni ve sitemap satırı verir; Cloudflare kendi
"content signals" açıklamalarını başına ekler.

### Form e-postaları: deneme sürümü ve iletişim (devrede, 2026-12-02)

Deneme sürümü formu (`/yazilim/<ürün>/deneme/`, `/en/software/<ürün>/trial/`)
`POST /api/deneme`'ye (formdaki `urun` alanı programı söyler; Worker'daki `URUNLER` listesinde
olmayan değer Presiyometre sayılır), iletişim formu (`/iletisim/`, `/en/contact/`) `POST /api/iletisim`'e
gönderilir; ikisi de e-postayla `hydortechnic@gmail.com`'a iletilir (`worker/index.js`).
Worker'daki `FORMLAR` tablosu her formun alanlarını, zorunlularını, e-posta konusunu ve
dönüş sayfasını tanımlar; yeni form bu tabloya eklenir. Ön yüzün ortak betiği
`src/scripts/api-form.ts` (`initApiForm`). Deneme formunun gerçek gönderimi kullanıcı
tarafından denendi, e-posta ulaştı. Kullanıcının seçimi: Formspree değil Cloudflare Worker (veri üçüncü
firmaya gitmez, ücretsiz).

- `wrangler.jsonc`: `main: worker/index.js`, `assets.run_worker_first: ["/api/*"]` (yalnız
  API Worker'dan geçer), `send_email` bağlaması `FORM_EPOSTA` (hedef `hydortechnic@gmail.com`,
  Email Routing'de doğrulanmış), `vars`: `FORM_GONDEREN=form@hydortech.com.tr`,
  `FORM_ALICI`. `nodejs_compat` gerekli (mimetext Buffer kullanır).
- Denetimler: bal kabı `_gotcha`, zorunlu alanlar ve KVKK onayı, Turnstile. "Yanıtla"
  başvuranın adresidir. Accept JSON ise JSON, değilse forma `?durum=…` ile 303 yönlendirme.
- **Geçiş anahtarı:** `src/config/site.ts` → `turnstileSiteKey`. Boşken form eskisi gibi
  e-posta programını açar (şu anki durum); doluyken Worker'a gönderir. Kod bu yüzden
  anahtar gelmeden güvenle yayına alındı.
- **Turnstile:** widget `hydortech.com.tr` (Managed). Site anahtarı `site.ts`'te; gizli anahtar
  Worker'da Secret `TURNSTILE_SECRET` olarak tanımlı (canlıda geçersiz belirteçle yoklandı:
  yanıt `dogrulama`, yani anahtar okunuyor). `wrangler.jsonc`'deki `vars` her dağıtımda
  paneldeki düz değişkenlerin üstüne yazar; gizli değişkenler (secret) korunur.
- Canlı yoklamada Python urllib Cloudflare tarayıcı denetimine takılır (hata 1010); `curl`
  ya da tarayıcı kullanın.
- **Yerel sınama:** `.dev.vars` (git dışı) `TURNSTILE_SECRET=1x0000000000000000000000000000000AA`
  (Cloudflare test anahtarı, her belirteci geçer); test site anahtarı `1x00000000000000000000AA`
  geçici olarak `turnstileSiteKey`'e yazılıp `npm run build` + `npx wrangler dev --local`.
  Yerel modda e-posta gönderilmez, `.wrangler/tmp/email/…/*.eml` dosyasına yazılır.
  Windows'ta `curl -F` ile Türkçe karakter gönderilirse kabuk kod sayfası yüzünden bozulur;
  sınamayı Python'la UTF-8 gövdeyle ya da tarayıcıdan yapın. 2026-12-02'de uçtan uca
  sınandı: Worker yanıtı, e-posta başlıkları ve gövde (Türkçe karakterler), tarayıcıda
  sonuç iletisi.
- `site.formEndpoint` (Formspree) kaldırıldı; iki form da Worker'ı kullanır. Turnstile site
  anahtarı boşaltılırsa deneme formu e-posta programını açar, iletişim sayfası yalnız
  e-posta bağlantısı gösterir.

### E-posta (tamam)

Cloudflare Email Routing açık (MX `route1-3.mx.cloudflare.net`, SPF TXT). Kural:
`info@hydortech.com.tr` → `hydortechnic@gmail.com` (doğrulandı, deneme e-postası ulaştı).
Catch-all → Drop (diğer adresler silinir; yeni adres gerekirse ayrı kural eklenir).
Yalnız gelen e-posta yönlenir; Gmail'den yanıt `hydortechnic@gmail.com` adresinden gider.

## Teknik Yazılar (altyapı yayında, ilk yazı taslak)

- Koleksiyon `yazilar` (`src/content/yazilar/tr|en/*.md`), adresler `/teknik-yazilar/` ve
  `/en/articles/`. Menü bağlantısı ilk yazı yayımlanınca kendiliğinden görünür.
- Formüller `$…$` ve `$$…$$`; derlemede KaTeX ile dizilir (`src/lib/katex-math.mjs`, Sätteri
  `features.math`). Yazı sayfası KaTeX CSS'ini yalnız kendisi yükler. Uzun açıklamalı
  çizelgeler dar sütunda taşar; öyle içerik maddeli listeyle yazılır.
- İlk yazı: `presiyometre-hidrostatik-yuk.md`, Presiyometre deposundaki
  `docs/hidrostatik/hidrostatik-yuk.md` ve `docs/elle-hesap/hidrostatik-kabul.md`'den.
  Kaynak raporda "Hazırlayan: BARSU" yazıyor; kullanıcı yazının HydorTech adına, Barsu'dan
  söz edilmeden yayımlanmasına karar verdi. Sayılar raporlardan, türetilen oranlar yeniden
  hesaplandı. **Kullanıcı şimdilik yayımlanmamasını istedi (`draft: true`).**
- Taslak yalnız `npm run dev`'de görünür. Cloudflare dal önizlemesi denendi
  (`taslak-hidrostatik` dalı) ama önizleme adresi oluşmadı (Cloudflare 404); dal gereksiz,
  silinebilir.

## Verilmiş kararlar ve gerekçeleri

**Barsu (barsu.com.tr) yalnız ilham kaynağıdır.** HydorTech ile Barsu ayrı firmalar. Barsu'nun
projeleri, rakamları, belgeleri ve metinleri HydorTech'inmiş gibi kullanılmaz; DSİ gibi işverenler
referansları iş bitirme belgesiyle doğrular. Hizmet yapısı ve kapsamdan ilham alınabilir, metin
kendi cümlelerimizle yazılır. Kişilerin önceki projeleri ileride ekip sayfasında, "Barsu'da yer
aldığı projeler" gibi atfedilerek yazılabilir.

**DSİ adı sitede geçmez.** Presiyometre DSİ için yazılmaya başlanmış bir program; sitede DSİ'nin
ürünü onayladığı izlenimi doğmamalı.
- Ürün sayfasında DSİ logolu rapor görüntüleri (`r-*.png`), şablon ekranı ve föy aktarımı ekranı
  kullanılmadı (rapor görüntülerinde gerçek proje adı ve kişi adları da vardı).
- Kılavuzda DSİ ifadeleri nötrleştirilir (`scripts/kilavuz-aktar.mjs` → `DUZELTMELER`).
  `.pdsi` uzantısı programın gerçek dosya uzantısı olduğu için kalır.

**Kutu Menfez Statik ve Yatay Sondaj (2026-12-02 eklendi).** Kaynakları
`../sap2000.eklenti/KutuMenfezNet` ve `../sap2000.eklenti/YataySondajNet`. Yatay Sondaj'ın hesap
yöntemi DSİ HY-01 R02 (2023) yönergesinin adıyla anılır (kullanıcı kararı: olgusal ad; logo ya da
onay iddiası yok). Barsu ve MİMPAŞ adı geçmez; programlardaki örnek proje verisi kullanılmaz.
Kullanıcı kararı (2026-12-02): eski SAP2000 eklentisinin .ktm dosyalarını içe aktarma ve Yatay
Sondaj'ın eski yöntem Excel raporu ürün sayfalarında, yan kutuda ve sürüm notlarında anılmaz.
Kullanıcı kararı (2026-12-23): Yatay Sondaj'da eski SAP2000 eklentisinin yöntemi (sabit mesnetli
halka, Marston, Restraints, Excel raporu) sitede hiç anılmaz: ürün sayfası, sürüm notları ve kılavuz.
Kılavuzda `scripts/kilavuz-aktar.mjs` → `SITE_DUZELTMELERI` ile çıkarılır, `YASAK` kalıntıyı yakalar;
kılavuzda konu başlığı "Hesap yöntemi" (adres `hesap-yontemleri` korunur). Programın kendi yardımında
bu bölümler duruyor. Kutu Menfez kılavuzundaki .ktm anılması için karar verilmedi.
Deneme süresi sitede bir haftadır; program yardımları hâlâ 30 gün diyorsa kılavuza
`scripts/kilavuz-aktar.mjs` → `SITE_DUZELTMELERI` ile bir hafta olarak aktarılır.
Kutu Menfez yardımında (2026-12-23) commit'lenmemiş yeni içerik vardı ("Hareketli yük" konusu,
"vute" yerine "guse", hendek içinde gömme); kılavuza aktarılmadı. Aktarılırsa ürün sayfasındaki
"vute" terimi de gözden geçirilmeli, `GRUP`'a "Hareketli yük" konusu eklenmeli.
Ekran görüntüleri programlar varsayılan girdilerle açılarak alındı, alt çubuktaki lisans sahibi adı
boyanarak örtüldü. Programların `%APPDATA%\BarSuProje\<program>\son-oturum.json` dosyası görüntü
alınmadan önce yedeklenip sonra geri konmalı (kullanıcının son oturumu).

**Tasarımlar uygulanmadan önce kullanıcının onayına sunulur.** Logo ve slider görseli için
önizleme sayfası hazırlanıp seçenekler soruldu; bu düzen sürdürülmeli.

**Logo:** "A · Bitişik HT" (H'nin sağ ayağı T'nin çubuğuyla tek parça, ara çubuk su yeşili).
Barsu logosunun dilinden esinlenildi ama sitenin lacivert ve su yeşili renkleri kullanıldı.
Çizim iki yerde: `src/components/Logo.astro` ve `public/favicon.svg` (biri değişirse öteki de).
`public/og.png` aynı logoyla üretildi. Basılı iş ve tescil için grafik tasarımcı ve marka vekili önerildi.

**Hakkımızda:** kuruluş yılı 2012 (`site.foundedYear`), "hydor" adının kökenini anlatan cümle
kullanıcının isteğiyle kaldırıldı. Pafta üslubunda bir vaziyet planı görseli (baraj, hazne,
sulama kanalı ve blokları) denendi, onaylandı, yayında görülünce kullanıcı beğenmedi ve
kaldırıldı. Sayfa şimdilik görselsiz.

**Ana sayfa slider'ı:** üç slayt (`src/data/hero.ts`): pafta üslubunda baraj tip enkesiti
(`BlueprintArt.astro`), Presiyometre, kuruma özel yazılım (`CodeArt.astro`). Zemin lacivert,
ızgarasız. Yan oklar 56 px, 1340 px altında gizli (kenar payı yetmiyor). Otomatik geçiş 8 sn,
fare üstünde ve odakta durur; "hareketi azalt" ayarında hiç geçmez. Kendi proje fotoğrafları
olunca ilk slayta tam genişlikte fotoğraf önerildi.

**Hizmetler:** Barajlar ve Göletler (birleşik), Sulama ve Drenaj, Taşkın Koruma ve Dere Islahı,
Geoteknik Mühendisliği, Hidroloji ve Hidrolik Analiz, Planlama Fizibilite ve Danışmanlık,
Mühendislik Yazılımları. Ana sayfada yazılım hizmeti ızgarada değil, aşağıdaki yazılım bölümünde.

**"Geoteknik" yazımı kullanıcının kararıdır.** tr-yazim denetimi DSİ terim tercihi olarak
"jeoteknik" önerir; bu uyarı yanlış alarm sayılır. Kararın `tr-yazim-proje.json` profiline
eklenmesi önerildi, kullanıcı henüz yanıtlamadı.

**Çevrimiçi araçlar (henüz yapılmadı):** basit hesaplayıcılar tarayıcıda TypeScript ile; Python
(Pyodide) yalnız hazır Python kodu ya da ağır sayısal iş gerekirse ve yalnız o sayfada.
Presiyometre'nin C# hesap çekirdeği tarayıcıya konmaz (geri çözülebilir, ticari ürün).

## Yayından önce kullanıcıda bekleyen işler

- Firma bilgileri tamam (2026-12-02): unvan "HydorTech Proje İnşaat Yazılım Anonim Şirketi",
  adres ve telefon. Adres ve telefonun barsu.com.tr'dekiyle aynı olduğu kullanıcıya hatırlatıldı
  (ortak ofis varsayıldı). İsteğe bağlı: workers.dev üretim adresi kapatılabilir.
- Alan adı bağlandı (`hydortech.com.tr`), asıl adres kök; `info@hydortech.com.tr` çalışıyor.
- `formEndpoint` (Formspree vb.). Boşken iletişim sayfası e-posta bağlantısı, deneme formu
  e-posta programında hazır ileti açar.
- KVKK metni (`src/views/Privacy.astro`) hukukçuya inceletilecek.
- Hizmet kapsamının doğrulanması: CBS çalışmaları, yapım danışmanlığı, dolgu malzemesi
  araştırması, jeolojik haritalama, jeofizik etüt, sismik tehlike analizi (son üçü Barsu'nun
  kapsamından). Firmanın yapmadığı hizmet sitede kalmamalı. Su temini ve ÇED bilerek eklenmedi.
- Hakkımızda ve hizmet metinleri taslak.
- Presiyometre sürüm notlarındaki tarih (26 Ekim 2026) paketleme günü; yayın tarihi farklıysa
  `src/data/surumler.ts`. Deneme sayfasındaki "iki iş günü" sözü kullanıcının süreciyle uyumlu olmalı.
- Presiyometre tanıtım videosu (ekran kaydını kullanıcı alacak).

## Önerilen sonraki işler

1. Ekip sayfası (yeni firmada güvenin ana kaynağı; DSİ kadroya bakar).
2. Teknik yazılar: Presiyometre deposundaki `docs/elle-hesap/` raporlarından (kalibrasyon,
   membran düzeltmesi, hidrostatik kabul, gömülme derinliği).
3. Çevrimiçi hesap araçları; ilk örnek olarak Manning ile kanal debisi önerildi.
4. Projeler oluştukça proje sayfaları, harita, kariyer, Cloudflare Web Analytics.

## Bilinen tuzaklar

- **Astro 7 Markdown işlemcisi Sätteri'dir.** `markdown.rehypePlugins` derlemeyi durdurur (eski
  `unified` işlemcisini ister). Başlık kimlikleri `src/lib/rehype-tr-slug.mjs` içindeki Sätteri hast
  eklentisiyle verilir (`satteri({ hastPlugins })`). Astro'nun kendi eklentisi Türkçe harfleri
  bırakır ve "İ" için görünmez birleşik nokta üretir (`i̇ş-akışı`). `@astrojs/markdown-satteri`
  bu yüzden doğrudan bağımlılık olarak eklendi.
- **Kılavuz dosyaları üretilir:** `src/content/kilavuz/<ürün>/` elle değiştirilmez;
  `npm run kilavuz -- <presiyometre|kutu-menfez|yatay-sondaj|hepsi>` programın yardımını okur
  (Presiyometre: `docs/yardim/*.md`; Kutu Menfez: tek `yardim.md`, `# ` başına bir konu;
  Yatay Sondaj: HTML kılavuz, `<h2>` başına bir konu). Yardımda nötrleştirilen bir cümle değişirse
  betik bilerek durur; `DUZELTMELER` yeni metne göre güncellenir.
- **Ürün sayfaları altyapısı:** deneme, kılavuz ve sürüm notları sayfaları `src/pages/yazilim/[urun]/`
  ve `src/pages/en/software/[urun]/` altında, ürün listesinden üretilir. Yeni program:
  `src/data/urunler.ts` kaydı, `src/data/surumler.ts` sürüm listesi, aktarıcı ve Worker `URUNLER`.
- **Markdown'da `$`:** matematik açık olduğundan `.$2k` gibi metinlerde `\$` yazılır.
- **Ekran görüntüsüyle doğrulama:** başsız Chrome `--virtual-time-budget` slider'ın CSS animasyon
  zamanlayıcısını doğru ilerletmez (ikinci slaytta takılmış gibi görünür); gerçek zamanlı ölçüm
  için Chrome DevTools protokolü kullanıldı. Başsız Chrome en küçük pencere genişliği yaklaşık
  500 px'tir; mobil görünüm 390 px'lik iframe ya da `Emulation.setDeviceMetricsOverride` ile alınmalı.
- **tr-yazim yanlış alarmları:** "geoteknik" (kullanıcı kararı), Türkçe harfsiz adres kimlikleri
  (`cizelgeyi-...`), alan terimleri. Alan terimleri `.tr-yazim-istisnalar.txt`'de.
- **Node:** Astro 7 en az Node 22.23.4 ister; `.node-version` Cloudflare için 24'ü sabitler.
- **Wrangler:** `wrangler` geliştirme bağımlılığı (4.169.1). npm 11 kurulum betiklerini
  varsayılan olarak çalıştırmaz ve uyarı verir; dağıtımı engellemiyor (dry-run başarılı).
  Cloudflare'de Deploy düğmesi tepki vermezse büyük olasılıkla proje adı zaten alınmıştır.
