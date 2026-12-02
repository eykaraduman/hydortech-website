export const languages = { tr: 'Türkçe', en: 'English' } as const;
export type Lang = keyof typeof languages;

// Sayfa adresleri. Türkçe sayfalar kökte, İngilizce sayfalar /en/ altında.
export const routes = {
  home: { tr: '/', en: '/en/' },
  services: { tr: '/hizmetler/', en: '/en/services/' },
  projects: { tr: '/projeler/', en: '/en/projects/' },
  software: { tr: '/yazilim/', en: '/en/software/' },
  news: { tr: '/haberler/', en: '/en/news/' },
  articles: { tr: '/teknik-yazilar/', en: '/en/articles/' },
  about: { tr: '/hakkimizda/', en: '/en/about/' },
  contact: { tr: '/iletisim/', en: '/en/contact/' },
  privacy: { tr: '/kvkk/', en: '/en/privacy/' },
} as const;
export type RouteKey = keyof typeof routes;

export const ui = {
  tr: {
    'nav.services': 'Hizmetler',
    'nav.projects': 'Projeler',
    'nav.software': 'Yazılım',
    'nav.news': 'Haberler',
    'nav.articles': 'Teknik Yazılar',
    'nav.about': 'Hakkımızda',
    'nav.contact': 'İletişim',
    'nav.menu': 'Menü',
    'cta.contact': 'Projenizi konuşalım',
    'cta.services': 'Hizmetlerimiz',
    'cta.more': 'Ayrıntılar',
    'cta.all': 'Tümünü gör',
    'footer.tagline': 'Su yapıları mühendisliği ve mühendislik yazılımları.',
    'footer.privacy': 'KVKK Aydınlatma Metni',
    'footer.rights': 'Tüm hakları saklıdır.',
    'project.client': 'İşveren',
    'project.location': 'Yer',
    'project.year': 'Yıl',
    'project.status': 'Durum',
    'project.scope': 'Kapsam',
    'project.status.tasarim': 'Tasarım aşamasında',
    'project.status.devam': 'Devam ediyor',
    'project.status.tamamlandi': 'Tamamlandı',
    'project.empty.title': 'İlk projelerimiz yakında burada',
    'project.empty.text':
      'HydorTech yeni kurulan bir firma. Tamamlanan ve süren projelerimizi bu sayfada yayımlayacağız. Bu arada hizmet alanlarımıza göz atabilir ya da bizimle doğrudan iletişime geçebilirsiniz.',
    'product.status.gelistiriliyor': 'Geliştiriliyor',
    'product.status.beta': 'Beta',
    'product.status.yayinda': 'Yayında',
    'product.features': 'Özellikler',
    'product.platforms': 'Platformlar',
    'product.screenshots': 'Ekran görüntüleri',
    'product.screenshots.hint': 'Büyütmek için görüntüye tıklayın.',
    'product.contact': 'Deneme sürümü ve lisans için yazın',
    'product.trial': 'Deneme sürümü isteyin',
    'product.close': 'Kapat',
    'product.empty.title': 'Ürünlerimiz geliştiriliyor',
    'product.empty.text':
      'Su yapıları projelerinde kendi ihtiyacımız için geliştirdiğimiz araçları ürünleştiriyoruz. Ürünler hazır oldukça burada tanıtılacak.',
    'news.empty.title': 'Henüz haber yok',
    'news.empty.text': 'Firma haberleri ve teknik yazılar burada yayımlanacak.',
    'news.back': 'Tüm haberler',
    'articles.lead': 'Presiyometre deneyi, temel tasarımı ve su yapıları hesapları üzerine kaynaklara dayanan, sayısal örnekli yazılar.',
    'articles.empty.title': 'Henüz yazı yok',
    'articles.empty.text': 'Teknik yazılarımız burada yayımlanacak.',
    'articles.back': 'Tüm teknik yazılar',
    'articles.read': 'dk okuma',
    'articles.sources': 'Kaynaklar',
    'articles.updated': 'Güncellendi',
    'draft': 'Taslak (yalnız geliştirme ortamında görünür)',
    'lang.switch': 'English',
    'skip': 'İçeriğe geç',
  },
  en: {
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.software': 'Software',
    'nav.news': 'News',
    'nav.articles': 'Articles',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'cta.contact': "Let's talk about your project",
    'cta.services': 'Our services',
    'cta.more': 'Details',
    'cta.all': 'View all',
    'footer.tagline': 'Hydraulic structures engineering and engineering software.',
    'footer.privacy': 'Privacy Notice',
    'footer.rights': 'All rights reserved.',
    'project.client': 'Client',
    'project.location': 'Location',
    'project.year': 'Year',
    'project.status': 'Status',
    'project.scope': 'Scope',
    'project.status.tasarim': 'In design',
    'project.status.devam': 'Ongoing',
    'project.status.tamamlandi': 'Completed',
    'project.empty.title': 'Our first projects will appear here soon',
    'project.empty.text':
      'HydorTech is a newly founded company. Completed and ongoing projects will be published on this page. In the meantime, take a look at our services or get in touch with us directly.',
    'product.status.gelistiriliyor': 'In development',
    'product.status.beta': 'Beta',
    'product.status.yayinda': 'Available',
    'product.features': 'Features',
    'product.platforms': 'Platforms',
    'product.screenshots': 'Screenshots',
    'product.screenshots.hint': 'Click an image to enlarge it.',
    'product.contact': 'Ask for a trial or a license',
    'product.trial': 'Request a trial',
    'product.close': 'Close',
    'product.empty.title': 'Our products are in development',
    'product.empty.text':
      'We are turning the tools we built for our own hydraulic engineering work into products. They will be introduced here as they become ready.',
    'news.empty.title': 'No news yet',
    'news.empty.text': 'Company news and technical articles will be published here.',
    'news.back': 'All news',
    'articles.lead': 'Source-based articles with worked examples on pressuremeter testing, foundation design and hydraulic calculations.',
    'articles.empty.title': 'No articles yet',
    'articles.empty.text': 'Our technical articles will be published here. Most are currently available in Turkish.',
    'articles.back': 'All articles',
    'articles.read': 'min read',
    'articles.sources': 'References',
    'articles.updated': 'Updated',
    'draft': 'Draft (visible in development only)',
    'lang.switch': 'Türkçe',
    'skip': 'Skip to content',
  },
} as const;

export type UIKey = keyof (typeof ui)['tr'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key];
}

export function route(lang: Lang, key: RouteKey): string {
  return routes[key][lang];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'tr' ? 'en' : 'tr';
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
