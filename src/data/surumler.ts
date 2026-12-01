import type { Lang } from '../i18n/ui';

// Presiyometre sürüm notları. Yeni sürüm listenin başına eklenir.
// Program sürümü Presiyometre deposundaki Directory.Build.props dosyasındadır.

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
