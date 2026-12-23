// Firma bilgileri. Sitenin her yerinde buradan okunur; tek yerden güncellenir.
export const site = {
  name: 'HydorTech',
  legalName: 'HydorTech Proje İnşaat Yazılım Anonim Şirketi', // Ticaret sicilindeki tam unvan
  email: 'info@hydortech.com.tr', // Cloudflare Email Routing ile yönlendirilir.
  phone: '+90 312 472 78 10', // Boş bırakılırsa gösterilmez.
  // Sayfada görünen adres. Boş bırakılırsa gösterilmez.
  address: 'Aşağı Öveçler Mah., 1314. Cd. No: 10/13, 06460 Çankaya / Ankara, Türkiye',
  // Arama motorları için yapılandırılmış adres (schema.org PostalAddress).
  postalAddress: {
    streetAddress: 'Aşağı Öveçler Mah., 1314. Cd. No: 10/13',
    postalCode: '06460',
    addressLocality: 'Çankaya',
    addressRegion: 'Ankara',
    addressCountry: 'TR',
  },
  city: 'Ankara',
  linkedin: '', // Örnek: 'https://www.linkedin.com/company/hydortech'
  github: '',
  // Cloudflare Turnstile site anahtarı (herkese açık). Doluyken deneme sürümü ve iletişim
  // formları Worker'daki /api/deneme ve /api/iletisim alıcılarına gönderilir, e-posta
  // kendiliğinden gider (worker/index.js). Boşken deneme formu ziyaretçinin e-posta
  // programında hazır bir ileti açar, iletişim sayfası yalnız e-posta bağlantısı gösterir.
  // Gizli anahtar (TURNSTILE_SECRET) Cloudflare'de Worker ayarlarına girilir.
  turnstileSiteKey: '0x4AAAAAAGcTKWPADbgbE2f0',
  foundedYear: 2012,
  // Deneme sürümü isteği açık mı. false iken sitedeki bütün "Deneme sürümü isteyin" bağlantıları
  // görünür ama tıklanamaz (src/components/DenemeBaglanti.astro, src/lib/rehype-deneme.mjs),
  // deneme formu da gönderilemez. Açmak için true yapın.
  denemeAcik: false,
};
