import type { Lang } from '../i18n/ui';

// Hizmet alanları. Metinler başlangıç taslağıdır; firmanın gerçek yetkinliklerine göre düzenleyin.
// `icon` değeri src/components/ServiceIcon.astro içindeki çizimlerden birini seçer.

export interface Service {
  id: string;
  icon: 'dam' | 'irrigation' | 'flood' | 'geotech' | 'hydrology' | 'feasibility' | 'software';
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  items: Record<Lang, string[]>;
}

export const services: Service[] = [
  {
    id: 'baraj',
    icon: 'dam',
    title: { tr: 'Barajlar ve Göletler', en: 'Dams and Ponds' },
    summary: {
      tr: 'Toprak, kaya dolgu ve beton barajlar ile sulama ve hayvan içme suyu göletlerinin planlama, kesin proje ve uygulama projesi aşamalarında mühendislik hizmeti.',
      en: 'Engineering for earthfill, rockfill and concrete dams and for irrigation and livestock ponds, from planning to final and construction design.',
    },
    items: {
      tr: [
        'Gövde tipi seçimi ve enkesit tasarımı',
        'Dolusavak, enerji kırıcı havuz ve dipsavak',
        'Derivasyon tüneli ve batardolar',
        'Sızma, şev stabilitesi ve deprem analizleri',
        'Su bütçesi ve hazne işletme çalışması',
      ],
      en: [
        'Dam type selection and cross-section design',
        'Spillway, stilling basin and bottom outlet',
        'Diversion tunnel and cofferdams',
        'Seepage, slope stability and seismic analyses',
        'Water budget and reservoir operation study',
      ],
    },
  },
  {
    id: 'sulama',
    icon: 'irrigation',
    title: { tr: 'Sulama ve Drenaj', en: 'Irrigation and Drainage' },
    summary: {
      tr: 'Klasik kanaletli ve basınçlı borulu sulama şebekeleri ile drenaj sistemlerinin planlama ve proje çalışmaları.',
      en: 'Planning and design of open-canal and pressurized pipe irrigation networks and drainage systems.',
    },
    items: {
      tr: [
        'Basınçlı borulu sulama şebekesi',
        'Ana kanal, iletim hattı ve sanat yapıları',
        'Pompa istasyonları ve terfi hatları',
        'Drenaj şebekesi ve tahliye kanalları',
        'Kanaletli şebekelerin borulu sisteme dönüştürülmesi',
      ],
      en: [
        'Pressurized pipe irrigation networks',
        'Main canals, conveyance lines and canal structures',
        'Pumping stations and rising mains',
        'Drainage networks and outlet channels',
        'Conversion of open-canal networks to pressurized pipe systems',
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
      tr: [
        'Taşkın modellemesi ve risk haritaları',
        'Havza ölçeğinde taşkın yönetim planları',
        'Dere ıslahı ve sedde projeleri',
        'Rüsubat kontrol yapıları',
      ],
      en: [
        'Flood modelling and hazard maps',
        'Catchment-scale flood management plans',
        'River training and levee design',
        'Sediment control structures',
      ],
    },
  },
  {
    id: 'geoteknik',
    icon: 'geotech',
    title: { tr: 'Geoteknik Mühendisliği', en: 'Geotechnical Engineering' },
    summary: {
      tr: 'Su yapılarının ve temellerinin tasarımı için zemin ve kaya koşullarının araştırılması, arazi ve laboratuvar deneylerinin değerlendirilmesi, yapı-zemin etkileşimi ve deprem analizleri.',
      en: 'Ground and rock investigation, evaluation of field and laboratory tests, soil-structure interaction and seismic analyses for water structures and their foundations.',
    },
    items: {
      tr: [
        'Jeolojik haritalama ve jeofizik etüt',
        'Sondaj, arazi ve laboratuvar deneyi programının hazırlanması',
        'Presiyometre, SPT ve permeabilite deneylerinin değerlendirilmesi',
        'Zemin ve kaya parametrelerinin belirlenmesi',
        'Temel taşıma gücü ve oturma hesapları',
        'Şev stabilitesi ve sızma analizleri',
        'Yapı-zemin etkileşimi ve sismik tehlike analizi',
        'Dolgu malzemesi alanlarının araştırılması',
        'Fizibiliteden uygulamaya her aşamada geoteknik rapor',
      ],
      en: [
        'Geological mapping and geophysical surveys',
        'Planning borehole, field and laboratory test programmes',
        'Evaluation of pressuremeter, SPT and permeability tests',
        'Determination of soil and rock parameters',
        'Foundation bearing capacity and settlement analyses',
        'Slope stability and seepage analyses',
        'Soil-structure interaction and seismic hazard analysis',
        'Investigation of fill material borrow areas',
        'Geotechnical reports at every stage, from feasibility to construction',
      ],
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
      tr: [
        'Taşkın frekans ve sentetik yöntemler',
        'Su potansiyeli ve su bütçesi çalışmaları',
        '1B / 2B hidrolik modelleme',
        'Hazne işletme çalışmaları',
      ],
      en: [
        'Flood frequency and synthetic methods',
        'Water potential and water budget studies',
        '1D / 2D hydraulic modelling',
        'Reservoir operation studies',
      ],
    },
  },
  {
    id: 'fizibilite',
    icon: 'feasibility',
    title: { tr: 'Planlama, Fizibilite ve Danışmanlık', en: 'Planning, Feasibility and Consulting' },
    summary: {
      tr: 'Su kaynakları projelerinin teknik ve ekonomik yapılabilirliğinin ortaya konması, ihale ve yapım aşamalarında danışmanlık.',
      en: 'Establishing the technical and economic viability of water resources projects, and consulting through tender and construction.',
    },
    items: {
      tr: [
        'Ön etüt, master plan ve planlama raporları',
        'Fizibilite, maliyet ve fayda analizleri',
        'CBS tabanlı veri toplama ve analiz',
        'Metraj, maliyet, teknik şartname ve ihale dokümanları',
        'Kontrollük ve yapım danışmanlığı',
      ],
      en: [
        'Preliminary studies, master plans and planning reports',
        'Feasibility and cost-benefit analyses',
        'GIS-based data collection and analysis',
        'Quantities, cost estimates, specifications and tender documents',
        'Construction supervision and consulting',
      ],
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
