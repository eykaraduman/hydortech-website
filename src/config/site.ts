// Firma bilgileri. Sitenin her yerinde buradan okunur; tek yerden güncellenir.
export const site = {
  name: 'HydorTech',
  legalName: 'HydorTech Mühendislik ve Yazılım', // Ticaret sicilindeki tam unvanla değiştirin.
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
  // İletişim formu için Formspree (formspree.io) gibi bir servisin adresi.
  // Boş bırakılırsa form yerine e-posta bağlantısı gösterilir.
  formEndpoint: '',
  foundedYear: 2026,
};
