import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
import presiyometreEkran from '../assets/products/presiyometre/ana-pencere.png';

// Ana sayfanın üst bölümündeki slaytlar. Sıra buradaki sıradır; ilk slayt
// sayfanın ana başlığıdır (h1), en önemli mesaj orada durmalı.
//
// visual:
//   'dam'   → pafta üslubunda baraj tip enkesiti (BlueprintArt)
//   'code'  → kod ve anahtar eğrisi çizimi (CodeArt)
//   'image' → `image` alanındaki ekran görüntüsü, pencere çerçevesi içinde

type T = Record<Lang, string>;

export interface HeroSlide {
  id: string;
  visual: 'dam' | 'code' | 'image';
  image?: ImageMetadata;
  imageAlt?: T;
  eyebrow: T;
  title: T;
  text: T;
  primary: { label: T; href: T };
  secondary?: { label: T; href: T };
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'muhendislik',
    visual: 'dam',
    eyebrow: { tr: 'Su yapıları mühendisliği · Yazılım', en: 'Hydraulic engineering · Software' },
    title: {
      tr: 'Suyu yöneten yapıları tasarlıyor, onları hesaplayan yazılımları geliştiriyoruz.',
      en: 'We design the structures that manage water, and build the software that calculates them.',
    },
    text: {
      tr: 'Baraj, gölet, sulama ve taşkın koruma projelerinde etüt, planlama ve projelendirme hizmeti veriyoruz. Mühendislik birikimimizi yazılıma dönüştürerek hesabı hızlı, sonucu izlenebilir kılıyoruz.',
      en: 'We provide surveys, planning and design for dams, ponds, irrigation and flood protection projects. By turning our engineering know-how into software, we make calculations fast and results traceable.',
    },
    primary: {
      label: { tr: 'Projenizi konuşalım', en: "Let's talk about your project" },
      href: { tr: '/iletisim/', en: '/en/contact/' },
    },
    secondary: {
      label: { tr: 'Hizmetlerimiz', en: 'Our services' },
      href: { tr: '/hizmetler/', en: '/en/services/' },
    },
  },
  {
    id: 'presiyometre',
    visual: 'image',
    image: presiyometreEkran,
    imageAlt: {
      tr: 'Presiyometre programının taşıma gücü ekranı',
      en: 'Bearing capacity screen of the Presiyometre software',
    },
    eyebrow: { tr: 'Yazılım · Presiyometre', en: 'Software · Presiyometre' },
    title: {
      tr: 'Presiyometre deneyinden sonuç raporuna, tek programda.',
      en: 'From pressuremeter test to final report, in one application.',
    },
    text: {
      tr: 'Kalibrasyon düzeltmeleri, düzeltilmiş deney eğrisi, Ménard yöntemiyle taşıma gücü ve oturma, PDF ve Word rapor. Bir hafta ücretsiz deneyin.',
      en: 'Calibration corrections, the corrected test curve, bearing capacity and settlement by the Ménard method, PDF and Word reports. Try it free for one week.',
    },
    primary: {
      label: { tr: 'Ürünü inceleyin', en: 'Explore the product' },
      href: { tr: '/yazilim/presiyometre/', en: '/en/software/presiyometre/' },
    },
    secondary: {
      label: { tr: 'Deneme sürümü isteyin', en: 'Request a trial' },
      href: { tr: '/yazilim/presiyometre/deneme/', en: '/en/software/presiyometre/trial/' },
    },
  },
  {
    id: 'ozel-yazilim',
    visual: 'code',
    eyebrow: { tr: 'Kuruma özel yazılım', en: 'Custom software' },
    title: {
      tr: "Excel'de yürüyen hesaplarınızı yazılıma dönüştürüyoruz.",
      en: 'We turn your spreadsheet calculations into software.',
    },
    text: {
      tr: 'Hesap tablolarını, proje takibini ve rapor üretimini kurumunuzun iş akışına uygun web ve masaüstü uygulamalarına taşıyoruz. CAD ve CBS entegrasyonları da dahil.',
      en: 'We move calculation spreadsheets, project tracking and report generation into web and desktop applications that fit your workflow, including CAD and GIS integrations.',
    },
    primary: {
      label: { tr: 'Yazılım hizmetlerimiz', en: 'Our software services' },
      href: { tr: '/yazilim/', en: '/en/software/' },
    },
    secondary: {
      label: { tr: 'İhtiyacınızı anlatın', en: 'Tell us what you need' },
      href: { tr: '/iletisim/', en: '/en/contact/' },
    },
  },
];
