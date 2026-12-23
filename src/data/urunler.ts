import type { Lang } from '../i18n/ui';

// Deneme sürümü, çevrimiçi kılavuz ve sürüm notları sayfası olan programlar.
// Anahtar, ürünün adresidir (/yazilim/<anahtar>/) ve src/content/products altındaki dosya adıyla aynıdır.
// Yeni program eklerken: buraya bir kayıt, src/data/surumler.ts'e sürüm listesi,
// scripts/kilavuz-aktar.mjs'e aktarıcı ve worker/index.js'teki URUNLER'e bir satır.

type TL = Record<Lang, string[]>;

export interface Urun {
  ad: string;
  // Kılavuzda konular sıra numarasının onlar basamağına göre gruplanır.
  kilavuzGruplari: Record<number, string>;
  kilavuzGiris: string;
  kilavuzAciklama: string; // sayfa açıklaması (meta description)
  kilavuzNot?: string; // kılavuz sayfalarının altındaki not
  deneme: {
    isletimSistemleri: string[]; // birden çoksa formda seçilir
    kullanimlar: TL;
    adimlar: TL;
    gereksinimler: TL;
  };
}

const ORTAK_KULLANIM: TL = {
  tr: ['Kamu kurumu', 'Mühendislik firması', 'Yüklenici firma', 'Akademik', 'Diğer'],
  en: ['Public agency', 'Engineering firm', 'Contractor', 'Academic', 'Other'],
};

export const urunler: Record<string, Urun> = {
  presiyometre: {
    ad: 'Presiyometre',
    kilavuzGruplari: {
      0: 'Başlarken',
      1: 'Kalibrasyon ve deneyler',
      2: 'Proje ve referanslar',
      3: 'Hesap',
      4: 'Rapor',
      5: 'Program',
    },
    kilavuzGiris:
      'Programın yardımındaki bütün konular burada. Programda her ekranın başlığındaki <b>?</b> düğmesi ya da <b>F1</b> tuşu aynı konuyu açar.',
    kilavuzAciklama:
      'Presiyometre programının çevrimiçi kullanım kılavuzu: kalibrasyon, deney eğrisi, föy aktarımı, taşıma gücü, oturma, korelasyonlar ve rapor.',
    kilavuzNot:
      'Formüller, referans çizelgeleri, abaklar ve örnekler program tarafından üretilir; programın içindeki yardımda yer alır.',
    deneme: {
      isletimSistemleri: ['Windows', 'macOS', 'Linux'],
      kullanimlar: {
        tr: ['Kamu kurumu', 'Mühendislik firması', 'Sondaj / laboratuvar firması', 'Akademik', 'Diğer'],
        en: ['Public agency', 'Engineering firm', 'Drilling / laboratory firm', 'Academic', 'Other'],
      },
      adimlar: {
        tr: [
          'İndirme bağlantısını en geç iki iş günü içinde e-postayla gönderiyoruz.',
          'Program ilk açılıştan sonra bir hafta bütün işlevleriyle çalışır.',
          'Deneme bitince program salt okunur olur: projeler açılır, sonuçlar görülür; kayıt ve rapor alınamaz.',
          'Lisans için programdaki istek kodunu bize gönderirsiniz; lisans o bilgisayara bağlanır.',
        ],
        en: [
          'We email you the download link within two business days.',
          'The software runs with all features for one week after first launch.',
          'After the trial it becomes read-only: projects open and results are visible, but saving and report export are disabled.',
          'For a license, send us the request code shown in the software; the license is tied to that computer.',
        ],
      },
      gereksinimler: {
        tr: [
          'Windows 10 ya da 11 (64 bit), kurulum paketi .NET çalışma ortamını içerir',
          'Windows kurulumu yönetici izni ister',
          'macOS (Intel ya da Apple Silicon) ve Linux (x64, arm64) paketleri',
          "Taranmış föyler için karakter tanıma yalnız Windows'ta",
        ],
        en: [
          'Windows 10 or 11 (64-bit); the installer includes the .NET runtime',
          'The Windows installer requires administrator rights',
          'Packages for macOS (Intel or Apple Silicon) and Linux (x64, arm64)',
          'Character recognition for scanned sheets on Windows only',
        ],
      },
    },
  },

  'kutu-menfez': {
    ad: 'Kutu Menfez Statik',
    kilavuzGruplari: { 0: 'Kullanım', 1: 'Hesap yöntemi', 2: 'Program' },
    kilavuzGiris:
      'Programın yardımındaki bütün konular burada. Programda <b>F1</b> tuşu yardımı açık olan sekmenin konusuyla açar.',
    kilavuzAciklama:
      'Kutu Menfez Statik programının çevrimiçi kullanım kılavuzu: girdiler, sonuçlar, PDF raporu, SAP2000 aktarımı, hesap yöntemi, AASHTO LRFD ve TS500 tasarım kuralları, depremli durum.',
    deneme: {
      isletimSistemleri: ['Windows'],
      kullanimlar: ORTAK_KULLANIM,
      adimlar: {
        tr: [
          'İndirme bağlantısını en geç iki iş günü içinde e-postayla gönderiyoruz.',
          'Program kurulduktan sonra bir hafta bütün işlevleriyle çalışır; kalan gün alt çubukta yazar.',
          'Deneme süresi dolunca hesap yapılamaz.',
          'Lisans için Yardım › Lisans penceresindeki makine kodunu bize gönderirsiniz; lisans o bilgisayara bağlanır.',
        ],
        en: [
          'We email you the download link within two business days.',
          'After installation the software runs with all features for one week; the days left are shown in the status bar.',
          'When the trial ends, calculations are disabled.',
          'For a license, send us the machine code from Help › License; the license is tied to that computer.',
        ],
      },
      gereksinimler: {
        tr: [
          'Windows 10 ya da 11 (64 bit); kurulum paketi .NET çalışma ortamını içerir',
          'SAP2000 gerekmez',
          '"SAP2000\'de çöz" komutu için SAP2000 v15; metin modeli (.$2k) v15 ve sonraki sürümlerde açılır',
        ],
        en: [
          'Windows 10 or 11 (64-bit); the installer includes the .NET runtime',
          'SAP2000 is not required',
          'SAP2000 v15 for the "Solve in SAP2000" command; the .$2k text model opens in v15 and later',
        ],
      },
    },
  },

  'yatay-sondaj': {
    ad: 'Yatay Sondaj',
    kilavuzGruplari: { 0: 'Başlarken', 1: 'Hesap', 2: 'Sonuçlar ve raporlar', 3: 'Program' },
    kilavuzGiris:
      'Programın kullanım kılavuzundaki bütün konular burada. Programda <b>Yardım › Kullanım kılavuzu</b> ya da <b>F1</b> aynı kılavuzu açar.',
    kilavuzAciklama:
      'Yatay Sondaj programının çevrimiçi kullanım kılavuzu: hesap yöntemleri, girdiler, tahkikler, sonuç sekmeleri, raporlar ve SAP2000 aktarımı.',
    deneme: {
      isletimSistemleri: ['Windows'],
      kullanimlar: ORTAK_KULLANIM,
      adimlar: {
        tr: [
          'İndirme bağlantısını en geç iki iş günü içinde e-postayla gönderiyoruz.',
          'Program ilk kurulduğu bilgisayarda bir hafta bütün işlevleriyle çalışır.',
          'Deneme süresi dolunca girdi bölmesi kapanır, hesap yapılamaz.',
          'Lisans için Yardım › Lisans penceresindeki makine kodunu bize gönderirsiniz; lisans o bilgisayara bağlanır.',
        ],
        en: [
          'We email you the download link within two business days.',
          'The software runs with all features for one week on the computer where it is first installed.',
          'When the trial ends, the input panel is locked and calculations are disabled.',
          'For a license, send us the machine code from Help › License; the license is tied to that computer.',
        ],
      },
      gereksinimler: {
        tr: [
          'Windows 10 ya da 11 (64 bit); kurulum paketi .NET çalışma ortamını içerir',
          'SAP2000 gerekmez',
          '"SAP2000 v15\'te oluştur" komutu için SAP2000 v15; metin modeli (.$2k) v15 ve sonraki sürümlerde açılır',
        ],
        en: [
          'Windows 10 or 11 (64-bit); the installer includes the .NET runtime',
          'SAP2000 is not required',
          'SAP2000 v15 for the "Build in SAP2000 v15" command; the .$2k text model opens in v15 and later',
        ],
      },
    },
  },
};

// Ürünün site içi adresleri
export const urunYolu = {
  sayfa: (u: string, lang: Lang) => (lang === 'tr' ? `/yazilim/${u}/` : `/en/software/${u}/`),
  deneme: (u: string, lang: Lang) => (lang === 'tr' ? `/yazilim/${u}/deneme/` : `/en/software/${u}/trial/`),
  surumNotlari: (u: string, lang: Lang) => (lang === 'tr' ? `/yazilim/${u}/surum-notlari/` : `/en/software/${u}/release-notes/`),
  kilavuz: (u: string) => `/yazilim/${u}/kilavuz/`, // kılavuz yalnız Türkçe
};

export const urunAnahtarlari = Object.keys(urunler);
