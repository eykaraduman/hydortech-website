import type { Lang } from '../i18n/ui';

// Programların sürüm notları. Her programın listesinde yeni sürüm başa eklenir.
// Program sürümleri: Presiyometre deposunda Directory.Build.props, Kutu Menfez ve Yatay Sondaj
// depolarında src/*.App/*.App.csproj içindeki <Version>.

type T = Record<Lang, string>;
type TL = Record<Lang, string[]>;

export interface Surum {
  surum: string;
  tarih: string; // YYYY-AA-GG
  durum: 'beta' | 'kararli';
  ozet: T;
  gruplar: { ad: T; maddeler: TL }[];
  kisitlar?: TL;
}

export const presiyometreSurumleri: Surum[] = [
  {
    surum: '0.9.0',
    tarih: '2026-10-26',
    durum: 'beta',
    ozet: {
      tr: 'İlk beta sürüm. Kalibrasyondan sonuç raporuna kadar presiyometre işinin tamamı tek programda.',
      en: 'First beta release. The complete pressuremeter workflow, from calibration to the final report, in one application.',
    },
    gruplar: [
      {
        ad: { tr: 'Kalibrasyon ve deneyler', en: 'Calibration and tests' },
        maddeler: {
          tr: [
            'Hacim ve basınç (membran) kalibrasyonu; temas hacmini otomatik bulma',
            'Kalibrasyon çizelgelerini Excel, CSV, Word ve PDF dosyasından aktarma',
            'Düzeltilmiş deney eğrisi; doğrusal kısmı hacim eğiminden ya da akma eğrisinden bulma',
            'Limit basınç için dört uzatma yöntemi, hidrostatik yük için üç kabul',
          ],
          en: [
            'Volume and pressure (membrane) calibration; automatic contact volume detection',
            'Importing calibration tables from Excel, CSV, Word and PDF files',
            'Corrected test curve; linear section from volume slope or creep curve',
            'Four extrapolation methods for limit pressure, three hydrostatic head assumptions',
          ],
        },
      },
      {
        ad: { tr: 'Deney föyü aktarımı', en: 'Test sheet import' },
        maddeler: {
          tr: [
            'PDF, Excel, Word, CSV ve görüntü dosyalarından föy aktarımı, birden çok dosya birlikte',
            'Taranmış föyler için karakter tanıma (OCR)',
            'Föyün kendi PL ve EM değerleriyle karşılaştırma ve föy tutarlılık denetimleri',
          ],
          en: [
            'Test sheet import from PDF, Excel, Word, CSV and image files, several files at once',
            'Optical character recognition (OCR) for scanned sheets',
            "Comparison with the sheet's own PL and EM values, and sheet consistency checks",
          ],
        },
      },
      {
        ad: { tr: 'Hesap', en: 'Calculations' },
        maddeler: {
          tr: [
            'Ménard yöntemiyle taşıma gücü; Baguelin abağından k, eşdeğer gömülme he',
            'Ménard yöntemiyle oturma; homojen ve heterojen zemin, titreşimli oturma, servis basıncı',
            'Aynı kuyuda birden çok temel derinliği, her birinin kendi girdileriyle',
            'Taşıma gücü ve oturma için adım adım el çözümü; PDF ve Markdown olarak kaydetme',
            'Korelasyonlar: cu, φ\', modüller, Ks, qc ve SPT N, her bağıntının kaynağıyla',
          ],
          en: [
            'Bearing capacity by the Ménard method; k from the Baguelin chart, equivalent embedment he',
            'Settlement by the Ménard method; homogeneous and layered ground, vibration settlement, service pressure',
            'Several foundation depths per borehole, each with its own inputs',
            'Step-by-step hand solution for bearing capacity and settlement; save as PDF or Markdown',
            "Correlations: cu, φ', moduli, Ks, qc and SPT N, each with its source",
          ],
        },
      },
      {
        ad: { tr: 'Rapor', en: 'Reports' },
        maddeler: {
          tr: [
            'Sonuç raporu, deney raporu, korelasyon raporu ve şablonlu rapor',
            'PDF ve Word (DOCX) çıktısı; önizleme kaydedilecek PDF\'in kendisi',
            'Presiyometre deney logları, ayrı PDF olarak da',
            'Kurum adı ve logosu rapor, föy ve loglarda',
          ],
          en: [
            'Results report, test report, correlation report and template-based report',
            'PDF and Word (DOCX) output; the preview is the PDF that will be saved',
            'Pressuremeter test logs, also as a separate PDF',
            'Organization name and logo on reports, sheets and logs',
          ],
        },
      },
      {
        ad: { tr: 'Kullanım', en: 'Usability' },
        maddeler: {
          tr: [
            'Çizelgelere Excel ve Word\'den yapıştırma, son 100 adımı geri alma',
            'Dakikada bir otomatik kurtarma kaydı, hata günlüğü',
            'Açık ve koyu tema; her ekranda F1 ile yardım',
            'Kitaplardan ve literatürden alınmış çözümlü örnekler',
            '30 gün tam işlevli deneme; bilgisayara bağlı sürekli ya da süreli lisans',
            'Windows kurulum paketi; macOS ve Linux paketleri',
          ],
          en: [
            'Paste from Excel and Word into tables, undo the last 100 steps',
            'Automatic recovery file every minute, error log',
            'Light and dark themes; F1 help on every screen',
            'Worked examples from textbooks and the literature',
            '30-day full-featured trial; perpetual or term license tied to the computer',
            'Windows installer; macOS and Linux packages',
          ],
        },
      },
    ],
    kisitlar: {
      tr: [
        'Taranmış föy ve görüntü için karakter tanıma yalnız Windows\'ta çalışır.',
        'Eski .xls ve .doc biçimleri okunmaz; dosyayı .xlsx ya da .docx olarak kaydedin.',
        'Arayüz ve yardım yalnız Türkçedir.',
      ],
      en: [
        'Character recognition for scanned sheets and images works on Windows only.',
        'Legacy .xls and .doc formats are not supported; save the file as .xlsx or .docx.',
        'The interface and help are in Turkish only.',
      ],
    },
  },
];

export const kutuMenfezSurumleri: Surum[] = [
  {
    surum: '2.0.0',
    tarih: '2026-12-02',
    durum: 'kararli',
    ozet: {
      tr: 'SAP2000 gerektirmeyen bağımsız program. Çözüm, hareketli yük analizi, betonarme tasarım ve PDF rapor programın içinde.',
      en: 'A standalone application that does not require SAP2000. Analysis, moving load analysis, reinforced concrete design and the PDF report are all built in.',
    },
    gruplar: [
      {
        ad: { tr: 'Model ve yükler', en: 'Model and loads' },
        maddeler: {
          tr: [
            '1, 2, 3 ya da 4 gözlü kutu menfez; alt ve üst vute',
            'Zemin yayları üzerinde iki boyutlu çerçeve; vuteli bölümlerde değişken kesit',
            'Düşey dolgu (toprak-yapı etkileşim katsayısıyla), yanal toprak itkisi, sürşarj, kaplama ve menfez içindeki su',
            'Dolguda kemerlenme ve aktif itki seçenekleri',
          ],
          en: [
            'Box culverts with 1, 2, 3 or 4 cells; top and bottom haunches',
            'Two-dimensional frame on soil springs; variable section along haunches',
            'Vertical earth load (with the soil-structure interaction factor), lateral earth pressure, surcharge, wearing surface and water inside the cells',
            'Options for arching in the fill and active earth pressure',
          ],
        },
      },
      {
        ad: { tr: 'Hareketli yük ve deprem', en: 'Moving load and earthquake' },
        maddeler: {
          tr: [
            'AASHTO H20-S16 ve H30-S24 kamyonları; şerit sayısı, çoklu bulunuş ve darbe katsayısı',
            'Tesir çizgisi yöntemiyle hareketli yük analizi, SAP2000 Moving Load çözümüyle aynı sonuç',
            'Depremli durum: yapı ve dolgu ataleti, Mononobe-Okabe itki artışı',
            'Deprem kuvvetinin dengelenmesi için üç yöntem: taban sürtünmesi, pasif direnç, yatay zemin yayları',
          ],
          en: [
            'AASHTO H20-S16 and H30-S24 trucks; number of lanes, multiple presence and dynamic load allowance',
            'Moving load analysis by influence lines, giving the same results as the SAP2000 Moving Load solution',
            'Seismic case: inertia of the structure and the fill, Mononobe-Okabe pressure increment',
            'Three ways to balance the seismic force: base friction, passive resistance, horizontal soil springs',
          ],
        },
      },
      {
        ad: { tr: 'Betonarme tasarım', en: 'Reinforced concrete design' },
        maddeler: {
          tr: [
            'AASHTO LRFD ve TS500 kombinasyonları, taşıma ve kullanım zarfları',
            'Her üyenin her yüzü için donatı seçimi: çap ve aralık',
            'Kesme tahkiki; AASHTO çatlak aralığı ve TS500 çatlak genişliği',
            'TS500 en az donatı ve dağıtma donatısı',
          ],
          en: [
            'AASHTO LRFD and TS500 combinations, strength and service envelopes',
            'Bar size and spacing selected for every face of every member',
            'Shear check; AASHTO crack spacing and TS500 crack width',
            'TS500 minimum and distribution reinforcement',
          ],
        },
      },
      {
        ad: { tr: 'Rapor ve aktarım', en: 'Report and export' },
        maddeler: {
          tr: [
            'Girdilerden sonuca dokuz bölümlük PDF hesap raporu, program içinde önizleme',
            'SAP2000 metin modeli (.$2k); SAP2000 v15 kuruluysa modeli kurup çözme',
            'Eski eklentinin .ktm dosyalarını içe aktarma',
            '30 gün tam işlevli deneme; bilgisayara bağlı lisans',
          ],
          en: [
            'Nine-section PDF calculation report, from inputs to conclusions, with an in-app preview',
            'SAP2000 text model (.$2k); builds and solves the model when SAP2000 v15 is installed',
            'Import of .ktm files from the earlier add-in',
            '30-day full-featured trial; license tied to the computer',
          ],
        },
      },
    ],
    kisitlar: {
      tr: [
        'Program yalnız Windows (64 bit) için kurulur.',
        '"SAP2000\'de çöz" komutu yalnız SAP2000 v15 ile çalışır; diğer sürümlerde .$2k metin modeli içe aktarılır.',
        'Arayüz, yardım ve rapor yalnız Türkçedir.',
      ],
      en: [
        'The software installs on Windows (64-bit) only.',
        'The "Solve in SAP2000" command works with SAP2000 v15 only; other versions import the .$2k text model.',
        'The interface, help and report are in Turkish only.',
      ],
    },
  },
];

export const yataySondajSurumleri: Surum[] = [
  {
    surum: '3.0.0',
    tarih: '2026-12-02',
    durum: 'kararli',
    ozet: {
      tr: 'DSİ HY-01 R02 (2023) yönergesinin yöntemiyle doğrusal olmayan çözüm, PDF hesap raporu ve SAP2000 aktarımı.',
      en: 'Nonlinear analysis following the DSİ HY-01 R02 (2023) guideline, a PDF calculation report and export to SAP2000.',
    },
    gruplar: [
      {
        ad: { tr: 'Hesap yöntemi', en: 'Method' },
        maddeler: {
          tr: [
            'DSİ HY-01 R02 (2023) Yatay Sondaj Projeleri Örnek Hesap Yönergesinin yöntemi',
            'Rijit mesnetsiz halka; yalnız basınçta çalışan radyal zemin yayları, tek doğrusal olmayan statik durum',
            'Terzaghi kemerlenmesiyle düşey zemin yükü; sığ tünelde zeminin tam ağırlığı',
            'Eski SAP2000 eklentisinin yöntemi, eski projeleri yeniden üretmek için',
          ],
          en: [
            'Method of the DSİ HY-01 R02 (2023) guideline for horizontal boring projects',
            'Ring without rigid supports; compression-only radial soil springs, a single nonlinear static case',
            'Vertical earth load with Terzaghi arching; full overburden for shallow tunnels',
            'The method of the earlier SAP2000 add-in, to reproduce older projects',
          ],
        },
      },
      {
        ad: { tr: 'Yükler', en: 'Loads' },
        maddeler: {
          tr: [
            'Karayolu (H30-S24), demiryolu (Cooper E80) ya da elle girilen trafik yükü',
            'İsteğe bağlı yeraltı suyu: batık zemin, su basıncı ve yüzme tahkiki',
            'İtme sürtünmesinde toplam ya da efektif gerilme',
          ],
          en: [
            'Highway (H30-S24), railway (Cooper E80) or user-defined traffic load',
            'Optional groundwater: submerged soil, water pressure and flotation check',
            'Total or effective stress for jacking friction',
          ],
        },
      },
      {
        ad: { tr: 'Tahkikler', en: 'Checks' },
        maddeler: {
          tr: [
            'Enkesit gerilmesi, deformasyon, eksenel ve çok eksenli gerilme',
            'AWWA M11 burkulması ve izolatör tahkiki',
            'Bilgi amaçlı Euler burkulması ve itme duvarı zımbalaması',
          ],
          en: [
            'Section stress, deflection, axial and combined stress',
            'AWWA M11 buckling and casing spacer (isolator) check',
            'Euler buckling and thrust wall punching shear, for information',
          ],
        },
      },
      {
        ad: { tr: 'Rapor ve aktarım', en: 'Report and export' },
        maddeler: {
          tr: [
            'PDF hesap raporu: girdiler, yükler, model, kesit tesiri diyagramları, tahkikler, itme duvarı ve izolatör krokileri',
            'Eski yöntem için Excel raporu',
            'SAP2000 metin modeli (.$2k); SAP2000 v15 kuruluysa modeli kurup çözme',
            'Kesit tesirleri, şekil değiştirme, gerilme ve deplasman çizelgeleri',
            '30 gün tam işlevli deneme; bilgisayara bağlı lisans',
          ],
          en: [
            'PDF calculation report: inputs, loads, model, force diagrams, checks, thrust wall and isolator sketches',
            'Excel report for the earlier method',
            'SAP2000 text model (.$2k); builds and solves the model when SAP2000 v15 is installed',
            'Force diagrams, deformed shape, stress and displacement tables',
            '30-day full-featured trial; license tied to the computer',
          ],
        },
      },
    ],
    kisitlar: {
      tr: [
        'Program yalnız Windows (64 bit) için kurulur.',
        '"SAP2000 v15\'te oluştur" komutu yalnız SAP2000 v15 ile çalışır; diğer sürümlerde .$2k metin modeli içe aktarılır.',
        'Cooper E80 trafik yükü 0,9–12,2 m örtü yüksekliği için tanımlıdır.',
        'Arayüz, yardım ve rapor yalnız Türkçedir.',
      ],
      en: [
        'The software installs on Windows (64-bit) only.',
        'The "Build in SAP2000 v15" command works with SAP2000 v15 only; other versions import the .$2k text model.',
        'The Cooper E80 traffic load is defined for cover depths of 0.9–12.2 m.',
        'The interface, help and report are in Turkish only.',
      ],
    },
  },
];

// Ürün adresi (slug) → sürüm listesi
export const surumler: Record<string, Surum[]> = {
  presiyometre: presiyometreSurumleri,
  'kutu-menfez': kutuMenfezSurumleri,
  'yatay-sondaj': yataySondajSurumleri,
};
