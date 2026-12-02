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
  // Cloudflare Turnstile site anahtarı (herkese açık). Doluyken deneme sürümü formu
  // Worker'daki /api/deneme alıcısına gönderilir ve e-posta kendiliğinden gider.
  // Boşken form, ziyaretçinin e-posta programında hazır bir ileti açar.
  // Gizli anahtar (TURNSTILE_SECRET) Cloudflare'de Worker ayarlarına girilir.
  turnstileSiteKey: '0x4AAAAAAGcTKWPADbgbE2f0',
  // İletişim formu için Formspree (formspree.io) gibi bir servisin adresi.
  // Boş bırakılırsa form yerine e-posta bağlantısı gösterilir.
  formEndpoint: '',
  foundedYear: 2026,
};
