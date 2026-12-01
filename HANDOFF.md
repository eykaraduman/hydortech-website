# HANDOFF — HydorTech web sitesi

Son güncelleme: 2026-12-01. Bu dosya, işi devralacak oturumun nerede kalındığını,
hangi kararların neden verildiğini ve sırada ne olduğunu bilmesi içindir. Kurulum ve
günlük kullanım README.md'dedir; burada tekrarlanmaz.

## Durum özeti

- Astro 7 ile Türkçe ve İngilizce statik site. Türkçe kökte (`/hizmetler/`), İngilizce `/en/` altında.
- 40 sayfa hatasız derleniyor, `astro check` temiz, iç bağlantı denetimi 1202 bağlantıda sorunsuz.
- Depo: https://github.com/eykaraduman/hydortech-website (özel). Son commit `b07e8d4`, `main`.
  `site-guncellemeleri` dalı `main`'e birleştirildi, artık gereksiz (yerelde ve GitHub'da duruyor, silinebilir).
  Bu dosya (HANDOFF.md) henüz commit edilmedi.
- Git kimliği: esen.yalim <esen.yalim@gmail.com> (genel git ayarından).

## Yayın ve alan adı (2026-12-01 itibarıyla)

- **Cloudflare Workers** projesi `hydortech-website` oluşturuldu (Pages değil; Cloudflare yeni
  hesabı Workers akışına aldı). GitHub `main`'e bağlı: build `npm run build`, deploy
  `npx wrangler deploy`, preview build açık. Workers akışında "Framework preset" yoktur; yerini
  `wrangler.jsonc` tutar (dist/ statik dosyalar, bulunamayan adreste 404 sayfası).
  `npx wrangler deploy --dry-run` yerelde 119 dosyayla başarılı.
- **Doğrulanmadı:** ilk başarılı dağıtım ve `….workers.dev` adresi. Kullanıcıdan adres istendi,
  henüz gelmedi. Adres gelince yayındaki sayfalar, İngilizce sayfalar, kılavuz ve 404 denetlenecek.
- **Alan adı:** `hydortech.com.tr`, Turhost'tan alındı. Cloudflare'e eklendi (Free plan), durumu
  **pending**. DNS taramasında hiç kayıt çıkmadı (MX dahil).
- **Nameserver değişikliği (2026-12-01):** Kullanıcı Turhost panelinde nameserver'ları
  Cloudflare'inkilerle değiştirdi. Aynı gün yapılan DNS sorgusunda değişiklik TRABİS'e henüz
  işlenmemişti: `.tr` kaydı alan adını hâlâ `37.230.110.110` ve `37.230.111.111`'e (büyük olasılıkla
  Turhost'un eski sunucuları) yönlendiriyor, bu sunucular sorguyu reddediyor, sonuç SERVFAIL.
  DS kaydı yok, yani DNSSEC engel değil. Bu ağdan `ns1.nic.tr`'ye ulaşılamıyor; denetim için
  Google DNS JSON API kullanıldı:
  `curl -s "https://dns.google/resolve?name=hydortech.com.tr&type=NS"` (yanıttaki "Comment"
  alanı reddeden sunucuları gösterir). Cloudflare'in nameserver'ları yanıtta görününce ve
  Cloudflare'den "active" e-postası gelince 2. adıma geçilir. Kullanıcıya Turhost'ta işlemin
  durumunu ve onay e-postası olup olmadığını kontrol etmesi söylendi.
- **Sıradaki adımlar (kullanıcıda):**
  1. ~~Turhost'ta nameserver değişikliği~~ (yapıldı, TRABİS'e işlenmesi bekleniyor).
  2. "Active" e-postası gelince: Worker → Settings → Domains & Routes → Custom domain olarak
     önce `www.hydortech.com.tr`, sonra `hydortech.com.tr`. A/CNAME kayıtları elle eklenmez,
     Cloudflare kendisi oluşturur (DNS sayfasındaki "Visitors cannot reach" önerileri yok sayılır).
  3. Rules → Redirect Rules → "Redirect from root to WWW" şablonu: asıl adres `www`.
     `astro.config.mjs` → `SITE` zaten `https://www.hydortech.com.tr`; kod değişikliği gerekmez.
  4. **E-posta:** MX kaydı yok, `info@hydortech.com.tr`'ye gelen e-posta geri döner; sitenin her
     yerinde bu adres yazıyor. Önerilen: Cloudflare Email Routing ile kullanıcının Gmail'ine
     yönlendirme (alan adı etkinleşince). Kurumsal e-posta tercih edilirse ona göre MX.
  5. Sonra Google Search Console kaydı.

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

**Tasarımlar uygulanmadan önce kullanıcının onayına sunulur.** Logo ve slider görseli için
önizleme sayfası hazırlanıp seçenekler soruldu; bu düzen sürdürülmeli.

**Logo:** "A · Bitişik HT" (H'nin sağ ayağı T'nin çubuğuyla tek parça, ara çubuk su yeşili).
Barsu logosunun dilinden esinlenildi ama sitenin lacivert ve su yeşili renkleri kullanıldı.
Çizim iki yerde: `src/components/Logo.astro` ve `public/favicon.svg` (biri değişirse öteki de).
`public/og.png` aynı logoyla üretildi. Basılı iş ve tescil için grafik tasarımcı ve marka vekili önerildi.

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

- `src/config/site.ts`: tam unvan, gerçek e-posta, telefon, adres (şimdiki e-posta ve şehir geçici).
- Alan adı kesinleşti (`hydortech.com.tr`); `SITE` ve `info@hydortech.com.tr` zaten bununla uyumlu.
  E-posta yönlendirmesi kurulmadan bu adres çalışmaz (yukarıda, Yayın ve alan adı → 4).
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
- **Kılavuz dosyaları üretilir:** `src/content/kilavuz/` elle değiştirilmez; `npm run kilavuz`
  `../presiyometre.dsi/docs/yardim` klasörünü okur. Yardımda nötrleştirilen bir cümle değişirse
  betik bilerek durur; `DUZELTMELER` yeni metne göre güncellenir.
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
