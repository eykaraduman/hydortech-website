import type { Lang } from '../i18n/ui';

// Hizmet alanları. Metinler başlangıç taslağıdır; firmanın gerçek yetkinliklerine göre düzenleyin.
// `icon` değeri src/components/ServiceIcon.astro içindeki çizimlerden birini seçer.

export interface Service {
  id: string;
  icon: 'dam' | 'pond' | 'irrigation' | 'flood' | 'hydrology' | 'feasibility' | 'software';
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  items: Record<Lang, string[]>;
}

export const services: Service[] = [
  {
    id: 'baraj',
    icon: 'dam',
    title: { tr: 'Barajlar', en: 'Dams' },
    summary: {
      tr: 'Toprak, kaya dolgu ve beton barajların planlama, kesin proje ve uygulama projesi aşamalarında mühendislik hizmeti.',
      en: 'Engineering for earthfill, rockfill and concrete dams from planning to final and construction design.',
    },
    items: {
      tr: [
        'Gövde tipi seçimi ve enkesit tasarımı',
        'Dolusavak, enerji kırıcı havuz ve dipsavak',
        'Derivasyon tüneli ve batardolar',
        'Sızma, şev stabilitesi ve deprem analizleri',
      ],
      en: [
        'Dam type selection and cross-section design',
        'Spillway, stilling basin and bottom outlet',
        'Diversion tunnel and cofferdams',
        'Seepage, slope stability and seismic analyses',
      ],
    },
  },
  {
    id: 'golet',
    icon: 'pond',
    title: { tr: 'Göletler', en: 'Small Dams and Ponds' },
    summary: {
      tr: 'Sulama ve hayvan içme suyu amaçlı göletlerin etüt, planlama ve projelendirilmesi.',
      en: 'Survey, planning and design of small reservoirs for irrigation and livestock water supply.',
    },
    items: {
      tr: ['Hazne ve gövde tasarımı', 'Dolusavak ve çevirme yapıları', 'Su bütçesi ve işletme çalışması'],
      en: ['Reservoir and embankment design', 'Spillway and diversion structures', 'Water budget and operation study'],
    },
  },
  {
    id: 'sulama',
    icon: 'irrigation',
    title: { tr: 'Sulama Sistemleri', en: 'Irrigation Systems' },
    summary: {
      tr: 'Klasik kanaletli ve basınçlı borulu sulama şebekelerinin planlama ve proje çalışmaları.',
      en: 'Planning and design of open-canal and pressurized pipe irrigation networks.',
    },
    items: {
      tr: [
        'Basınçlı borulu sulama şebekesi',
        'Ana kanal ve sanat yapıları',
        'Pompa istasyonları ve terfi hatları',
        'Toplulaştırma ile uyumlu şebeke planlaması',
      ],
      en: [
        'Pressurized pipe irrigation networks',
        'Main canals and canal structures',
        'Pumping stations and rising mains',
        'Network planning aligned with land consolidation',
      ],
    },
  },
  {
    id: 'taskin',
    icon: 'flood',
    title: { tr: 'Taşkın Koruma ve Dere Islahı', en: 'Flood Protection and River Training' },
    summary: {
      tr: 'Taşkın riskini azaltan ıslah, sedde ve rüsubat kontrol yapılarının tasarımı.',
      en: 'Design of river training works, levees and sediment control structures that reduce flood risk.',
    },
    items: {
      tr: ['Taşkın modellemesi ve risk haritaları', 'Dere ıslahı ve sedde projeleri', 'Rüsubat kontrol yapıları'],
      en: ['Flood modelling and hazard maps', 'River training and levee design', 'Sediment control structures'],
    },
  },
  {
    id: 'hidroloji',
    icon: 'hydrology',
    title: { tr: 'Hidroloji ve Hidrolik Analiz', en: 'Hydrology and Hydraulic Analysis' },
    summary: {
      tr: 'Proje taşkını, akım gözlemleri ve hidrolik modellemeye dayanan sayısal analizler.',
      en: 'Numerical analyses based on design floods, streamflow records and hydraulic modelling.',
    },
    items: {
      tr: ['Taşkın frekans ve sentetik yöntemler', '1B / 2B hidrolik modelleme', 'Hazne işletme çalışmaları'],
      en: ['Flood frequency and synthetic methods', '1D / 2D hydraulic modelling', 'Reservoir operation studies'],
    },
  },
  {
    id: 'fizibilite',
    icon: 'feasibility',
    title: { tr: 'Planlama ve Fizibilite', en: 'Planning and Feasibility' },
    summary: {
      tr: 'Su kaynakları projelerinin teknik ve ekonomik yapılabilirliğinin ortaya konması.',
      en: 'Establishing the technical and economic viability of water resources projects.',
    },
    items: {
      tr: ['Master plan ve planlama raporları', 'Maliyet ve fayda analizleri', 'Kontrollük ve danışmanlık'],
      en: ['Master plans and planning reports', 'Cost-benefit analyses', 'Supervision and consultancy'],
    },
  },
  {
    id: 'yazilim',
    icon: 'software',
    title: { tr: 'Mühendislik Yazılımları', en: 'Engineering Software' },
    summary: {
      tr: 'Su yapıları projelerinde hesap, çizim ve raporlamayı hızlandıran yazılımlar ve kuruma özel çözümler.',
      en: 'Software that speeds up calculation, drafting and reporting in hydraulic projects, plus custom solutions.',
    },
    items: {
      tr: ['Hidrolik hesap araçları', 'CAD ve CBS entegrasyonları', 'Kuruma özel web uygulamaları'],
      en: ['Hydraulic calculation tools', 'CAD and GIS integrations', 'Custom web applications'],
    },
  },
];
