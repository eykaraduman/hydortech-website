---
name: "Kutu Menfez Statik"
tagline: "Betonarme kutu menfezlerin statik hesabı, hareketli yük analizi, AASHTO LRFD ve TS500 tasarımı, PDF hesap raporu"
summary: "Bir ile dört gözlü betonarme kutu menfezlerin hesabı tek programda: zemin yayları üzerinde çerçeve çözümü, AASHTO kamyonlarıyla hareketli yük analizi, depremli durum, donatı seçimi, kesme ve çatlak tahkikleri. Model SAP2000'e aktarılabilir, ama program SAP2000 gerektirmez."
status: beta
platforms: [Windows]
facts:
  - { label: "Sürüm", value: "2.0.0" }
  - { label: "Platform", value: "Windows 10 ve 11 (64 bit)" }
  - { label: "Arayüz dili", value: "Türkçe" }
  - { label: "Rapor çıktısı", value: "PDF" }
  - { label: "Yönetmelikler", value: "AASHTO LRFD, TS500" }
  - { label: "SAP2000", value: "Gerekmez; .$2k aktarımı, v15 ile doğrudan çözüm" }
  - { label: "Lisans", value: "1 hafta ücretsiz deneme; bilgisayara bağlı lisans" }
features:
  - 1–4 gözlü kutu menfez, alt ve üst guse
  - Zemin yayları üzerinde 2B çerçeve çözümü
  - AASHTO H20-S16 ve H30-S24 hareketli yük analizi
  - Depremli durum (Mononobe-Okabe)
  - AASHTO LRFD ve TS500 donatı seçimi, kesme ve çatlak tahkiki
  - PDF hesap raporu, SAP2000 aktarımı
trialUrl: "/yazilim/kutu-menfez/deneme/"
resources:
  - { label: "Kullanım kılavuzu", href: "/yazilim/kutu-menfez/kilavuz/" }
  - { label: "Hesap esasları (PDF)", href: "/belgeler/kutu-menfez-hesap-esaslari.pdf" }
  - { label: "Sürüm notları", href: "/yazilim/kutu-menfez/surum-notlari/" }
cover: ../../../assets/products/kutu-menfez/ana-pencere.png
coverAlt: "Kutu Menfez Statik programının ana penceresi: solda girdiler, sağda özet kartları ve üç gözlü menfezin moment zarfı"
screenshots:
  - src: ../../../assets/products/kutu-menfez/kesit-tesirleri.png
    caption: "Kesit tesirleri: AASHTO taşıma zarfında eğilme momenti; mavi en büyük, kırmızı en küçük değerler. Üstteki kartlar donatı, hareketli yük ve dolgu yükü özetidir."
  - src: ../../../assets/products/kutu-menfez/donati.png
    caption: "Donatı: her üyenin her yüzü için tasarım momenti, gereken ve en az donatı, seçilen çap ve aralık, çatlak kontrolü."
  - src: ../../../assets/products/kutu-menfez/kesme.png
    caption: "Kesme: her üyede kritik kesit, kesme dayanımı, Vu/Vr oranı ve kullanılan AASHTO bağıntısı."
  - src: ../../../assets/products/kutu-menfez/yukler.png
    caption: "Yükler: dolgu, yanal toprak itkisi, hareketli yük ve deprem yüklerinin değerleri ve bağıntıları."
  - src: ../../../assets/products/kutu-menfez/pdf-rapor.png
    caption: "PDF rapor: program içinde önizlenen hesap raporu; girdiler değiştikçe yenilenir."
order: 8
---

## Ne işe yarar

Kutu menfez hesabı çoğu zaman bir çerçeve programında kurulan model, ayrı bir hareketli yük çözümü ve Excel'de yapılan betonarme tasarımı arasında yürür. Bir ölçü değiştiğinde model yeniden kurulur, sonuçlar yeniden taşınır.

Kutu Menfez Statik bu işi tek programda yapar. Geometri, dolgu ve yükler girildiğinde program yükleri hesaplar, menfezi zemin yayları üzerinde çözer, hareketli yükü gezdirir, donatıyı seçer ve hesap raporunu hazırlar. Bir girdi değiştiğinde hesap kendiliğinden yenilenir; "Hesapla" düğmesi yoktur.

## İş akışı

1. **Geometri.** Göz sayısı (1–4), göz iç ölçüleri, tavan, taban ve duvar kalınlıkları, alt ve üst guseler girilir.
2. **Dolgu ve zemin.** Dolgu yüksekliği, içsel sürtünme açısı, birim hacim ağırlık ve tabandaki zemin yaylarının yatak katsayısı verilir. Kemerlenme ve aktif itki seçenekleri vardır.
3. **Yükler.** AASHTO kamyonu (H20-S16 ya da H30-S24), yol ve şerit genişliği, kaplama yükü ve menfez içindeki su seçilir. Darbe katsayısı ve tekerlek yükünün dolgu içinde yayılması programca bulunur.
4. **Deprem.** İstenirse depremli durum eklenir: yapı ve dolgu ataleti, Mononobe-Okabe itki artışı ve deprem kuvvetini karşılayan zemin direnci için üç yöntem.
5. **Sonuçlar.** Kesit tesiri diyagramları, donatı ve kesme çizelgeleri ile yük değerleri sekmelerde incelenir. Üstteki kartlar AASHTO ve TS500 tasarımının uygun olup olmadığını özetler.
6. **Rapor ve aktarım.** PDF hesap raporu kaydedilir. Model SAP2000'e aktarılabilir.

## Hesap yöntemi

Menfez, düğümleri eleman eksenlerinde olan iki boyutlu bir çerçeve olarak çözülür. Guseli bölümler değişken kesitli elemanlardır. Taban, düşey zemin yayları üzerine oturur.

- **Yükler:** zati ağırlık, düşey dolgu yükü (toprak-yapı etkileşim katsayısıyla), yanal toprak itkisinin en büyük ve en küçük hâli, hareketli yük sürşarjı, kaplama yükü ve menfez içindeki su.
- **Hareketli yük:** tesir çizgisi yöntemiyle, SAP2000'in Moving Load çözümüyle aynı biçimde bulunur. Kamyon tavan boyunca iki yönde gezdirilir.
- **Kombinasyonlar:** AASHTO STRENGTH ve SERVICE kombinasyonları ile TS500 taşıma ve kullanım kombinasyonları, zarflarıyla birlikte. Depremli durumda AASHTO Extreme Event I ve TS500 depremli kombinasyonları taşıma zarflarına katılır.

Yükler, bağıntılar, kombinasyonlar ve tasarım kuralları şekilleri, şartname maddeleri ve bir örnek hesapla birlikte [Hesap Esasları](/belgeler/kutu-menfez-hesap-esaslari.pdf) belgesinde anlatılır (PDF, 22 sayfa).

## Betonarme tasarım

Tasarım 1 m genişliğindeki şerit için, her üyenin her yüzünde ayrı ayrı yapılır. Donatı Ø12–Ø25 çaplarından ve 100–250 mm aralıklarından seçilir.

- **AASHTO LRFD:** eğilme dayanımı, en az donatı, sıcaklık-rötre donatısı, çatlak kontrolü için donatı aralığı ve kutu menfez döşemelerine özel kesme bağıntısı.
- **TS500:** tavan ve taban plak, kenar ve orta duvarlar betonarme duvar olarak; en az donatı, dağıtma donatısı, kesme ve çatlak genişliği tahkiki.

Kesme dayanımı yetmezse program bunu açıkça gösterir. Döşeme ve duvarlarda etriye kullanılmadığı için çözüm kalınlığı artırmaktır.

## Rapor

PDF hesap raporu dokuz bölümden oluşur: girdiler, yükler, hesap modeli, hareketli yük analizi, yük kombinasyonları, kesit tesirleri, AASHTO LRFD tasarımı, TS500 tasarımı, sonuç ve varsayımlar. Rapor program içinde önizlenir ve girdiler değiştikçe yenilenir. Proje, yüklenici, yapan ve kontrol eden bilgileri raporun ilk sayfasına yazılır.

## SAP2000 ile birlikte

Program SAP2000 olmadan çalışır. İsteyen, sonuçları SAP2000'de de görebilir:

- **Metin modeli (.\$2k):** elemanlar, zemin yayları, yük desenleri, hareketli yük tanımı, deprem durumları ve kombinasyonlar programdaki hesapla aynıdır. Dosya SAP2000 v15 ve sonraki sürümlerde içe aktarılır, SAP2000 aynı sonuçları verir.
- **SAP2000 v15'te çöz:** bilgisayarda SAP2000 v15 kuruluysa program modeli doğrudan kurar, çözer ve .sdb olarak kaydeder.

Programın sonuçları SAP2000 v15 çözümleriyle karşılaştırılarak doğrulanmıştır.

## Deneme ve lisans

Program kurulduktan sonra bir hafta bütün işlevleriyle çalışır. Lisans için programdaki makine kodu bize gönderilir; lisans o bilgisayara bağlanır.

[Deneme sürümü isteyin](/yazilim/kutu-menfez/deneme/). Lisans ve fiyat için [bizimle iletişime geçin](/iletisim/).
