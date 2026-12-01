# HydorTech web sitesi

Astro ile hazırlanmış, Türkçe ve İngilizce statik site. Türkçe sayfalar kökte (`/hizmetler/`), İngilizce sayfalar `/en/` altında (`/en/services/`) yayımlanır.

## Komutlar

| Komut | Ne yapar |
|---|---|
| `npm install` | Bağımlılıkları kurar (ilk seferde) |
| `npm run dev` | Geliştirme sunucusu: http://localhost:4321 (taslaklar da görünür) |
| `npm run build` | Yayına hazır siteyi `dist/` klasörüne üretir (taslaklar hariç) |
| `npm run preview` | Üretilen siteyi yerelde açar |
| `npm run check` | Tip ve içerik denetimi yapar |

## İçerik ekleme

Bütün içerik `src/content/` altında, Markdown dosyası olarak durur. Her koleksiyonda `tr/` ve `en/` klasörleri vardır. **İki dildeki sürüm aynı dosya adını taşır**; dil değiştirici bu sayede doğru sayfaya gider. Bir içeriğin yalnız Türkçesini yazarsanız İngilizce düğmesi İngilizce liste sayfasına yönlenir.

| Koleksiyon | Klasör | Adres |
|---|---|---|
| Projeler | `src/content/projects/` | `/projeler/<dosya-adı>/` |
| Yazılım ürünleri | `src/content/products/` | `/yazilim/<dosya-adı>/` |
| Haberler | `src/content/news/` | `/haberler/<dosya-adı>/` |

Her klasörde `draft: true` işaretli bir örnek dosya var. Yeni içerik için bu dosyayı kopyalayın, adını değiştirin (küçük harf, Türkçe karakter ve boşluk olmadan: `karadere-goleti.md`) ve `draft` satırını silin. Hangi alanların zorunlu olduğu `src/content.config.ts` dosyasında tanımlı; yanlış bir alan girerseniz `npm run dev` hata verir.

**Görseller:** Kapak görselini Markdown dosyasının yanına koyup `cover: ./gorsel.jpg` yazın. Astro görseli otomatik küçültür ve WebP biçimine çevirir; büyük drone fotoğraflarını olduğu gibi koyabilirsiniz.

**Menü:** Projeler ve Haberler, yayımlanmış en az bir içerik olana kadar menüde görünmez. İlk projeyi eklediğinizde kendiliğinden çıkar. Ana sayfadaki "Öne çıkan projeler" bölümü `featured: true` olan projeleri gösterir.

## Presiyometre kullanım kılavuzu

`/yazilim/presiyometre/kilavuz/` altındaki kılavuz, programın yardım dosyalarından üretilir. Program güncellendiğinde:

```
npm run kilavuz
```

Komut `../presiyometre.dsi/docs/yardim` klasörünü okur ve `src/content/kilavuz/` klasörünü baştan yazar. O klasördeki dosyaları elle değiştirmeyin; değişikliği programın yardımında yapın.

Aktarım sırasında kurum adı geçen cümleler nötrleştirilir (`scripts/kilavuz-aktar.mjs` içindeki `DUZELTMELER` listesi). Yardımda bu cümlelerden biri değişirse komut hiçbir şey yazmadan durur ve hangi cümlenin bulunamadığını söyler; listeyi yeni metne göre güncelleyin. Çıktıda kurum adı kalırsa da durur.

Sürüm notları `src/data/surumler.ts` dosyasındadır; yeni sürüm listenin başına eklenir.

## Sık değişen ayarlar

- **Firma bilgileri** (unvan, e-posta, telefon, adres, LinkedIn): `src/config/site.ts`
- **Hizmet alanları** ve açıklamaları: `src/data/services.ts`
- **Arayüz metinleri** ve sayfa adresleri: `src/i18n/ui.ts`
- **Sayfa metinleri** (ana sayfa, hakkımızda vb.): `src/views/` altındaki ilgili dosyanın başında
- **Renkler:** `src/styles/global.css` içindeki `:root` değişkenleri
- **Logo:** `src/components/Logo.astro` ve `public/favicon.svg`
- **Alan adı:** `astro.config.mjs` içindeki `SITE`

## İletişim formu

Statik sitenin form gönderimini alacak bir sunucusu yoktur. Bunun için [Formspree](https://formspree.io) gibi bir servis kullanılır: hesap açıp formu oluşturun, verdiği adresi `src/config/site.ts` içindeki `formEndpoint` alanına yazın. Alan boşken iletişim sayfasında form yerine e-posta bağlantısı görünür.

## Yayına alma (Cloudflare Pages)

1. Projeyi bir GitHub deposuna gönderin.
2. Cloudflare panelinde **Workers & Pages → Create → Pages → Connect to Git** ile depoyu seçin.
3. Derleme ayarları: framework **Astro**, build command `npm run build`, output directory `dist`.
4. **Custom domains** bölümünden alan adını bağlayın. SSL kendiliğinden gelir.

Bundan sonra her `git push` siteyi otomatik günceller. Ziyaretçi istatistiği için çerez kullanmayan Cloudflare Web Analytics aynı panelden tek tıkla açılabilir.

## Yayın öncesi yapılacaklar

- [ ] `src/config/site.ts`: tam unvan, gerçek e-posta, telefon, adres
- [ ] `astro.config.mjs`: kesin alan adı
- [ ] Hakkımızda ve hizmet metinlerini gözden geçirmek
- [ ] KVKK aydınlatma metnini bir hukukçuya inceletmek (`src/views/Privacy.astro`)
- [ ] Form servisi (`formEndpoint`)
- [ ] Kesinleşen logo ile `Logo.astro`, `favicon.svg` ve `public/og.png` dosyalarını güncellemek
