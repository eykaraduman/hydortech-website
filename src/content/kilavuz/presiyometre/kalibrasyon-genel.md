---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Kalibrasyon nedir"
order: 10
kimlik: "kalibrasyon.genel"
kaynak: "10-kalibrasyon-genel.md"
---
## Ne işe yarar

Arazide okunan basınç ve hacim değerleri zemine uygulanan gerçek değerler değildir.
Üç etki araya girer:

| Etki | Okumaya etkisi | Düzeltme |
|---|---|---|
| Su sütunu | Sondadaki basınç göstergeden büyüktür | Hidrostatik basınç eklenir |
| Membran direnci | Basıncın bir kısmı sondayı şişirmeye harcanır | Membran düzeltmesi düşülür |
| Donanımın genleşmesi | Hacmin bir kısmı sondaya ulaşmaz | Hacim düzeltmesi düşülür |

Kaynak: Kayabaşı, Cengiz, Yıldız 2016, Sığ Temellerde Presiyometre Deneyi, TMMOB JMO,
madde 2.1. TS EN ISO 22476-4, Ek B ve D.1.

## Ekran

Kalibrasyon bölümünün üç sekmesi var.

- **Kalibrasyon.** Sonda takımlarının kalibrasyon kayıtları: hacim kalibrasyonu,
  basınç kalibrasyonu ve bunlardan çıkan düzeltme çizelgeleri. Her konu solda
  çizelge, sağda grafik olarak gösterilir.
- **Deney eğrisi.** Kuyudaki her deneyin formu, düzeltilmiş çizelgesi, eğrisi ve
  belirlenen değerleri.
- **Deney föyü.** Seçili deneyin deney föyü düzenindeki görünümü.

Bir kalibrasyon kaydı birden çok kuyuda kullanılabilir. Deney kaydı kalibrasyonu
adıyla seçer, kalibrasyonun adı değişince deneyler de yeni adı alır.

## Kalibrasyon kaydı

Kalibrasyon sekmesinin solunda kayıtların listesi durur. **Ekle** boş bir kayıt
açar, **Kopyala** seçili kaydın kopyasını açar (yeni kalibrasyon eskisine
benziyorsa çizelgeleri baştan yazmamak için), **Sil** seçili kaydı siler.

| Alan | Açıklama |
|---|---|
| Ad | Deneylerin kalibrasyonu seçtiği ad, projede tek olmalı |
| Sonda boş hacmi Vc (cm³) | Sondanın şişmemiş hacmi |
| Tarih | Kalibrasyonun yapıldığı gün |
| Açıklama | Sonda takımı, yer, not |
| Hacim düzeltmesi | Hacim kalibrasyonundan ya da elle girilen çizelgeden |
| Membran düzeltmesi | Basınç kalibrasyonundan ya da elle girilen çizelgeden |

Her çizelgenin altında **Satır ekle** ve **Dosyadan aktar...** düğmeleri,
yanında grafiği vardır. Ayrıntı [Hacim kalibrasyonu](/yazilim/presiyometre/kilavuz/kalibrasyon-hacim-kaybi/)
ve [Basınç kalibrasyonu](/yazilim/presiyometre/kilavuz/kalibrasyon-basinc-kaybi/) sayfalarında.

## Çizelgeyi dosyadan aktarma

Her kalibrasyon çizelgesinin altındaki **Dosyadan aktar...** düğmesi çizelgeyi
Excel (xlsx), CSV, Word (docx) ya da PDF dosyasından okur. Okunan satırlar
çizelgedeki satırların yerine yazılır. Sonuç kalibrasyon kaydının altında yazar.
Okunamazsa çizelge değişmez.

- Dosyada iki sütun gerekir: basınç ile hacim. Düzeltme çizelgelerinde basınç
  ile düzeltme.
- Sütunlar başlıktan tanınır. Basınç başlığında "basınç" ya da "pressure",
  hacim başlığında "hacim", "volume" ya da "okuma" geçmeli. Düzeltme başlığında
  "düzeltme", "correction" ya da "membran" geçmeli. "Hacim ölçer basıncı"
  basınç sayılır. Sütunların sırası önemli değil.
- Başlık yoksa ilk iki sayısal sütun sırayla basınç ve değer kabul edilir.
- Hacim ve basınç kalibrasyonu aynı dosyada olabilir, yan yana ya da alt alta.
  Hangisinin alınacağını çizelgenin üstündeki ad belirler: "Hacim kalibrasyonu"
  ya da "Basınç kalibrasyonu". Ad yoksa ilk çizelge alınır ve uyarı verilir.
  Çalışma sayfasının adı da sayılır.
- Basınç kPa, MPa ya da bar ile verilmişse başlıktaki birimden tanınır ve
  kg/cm²'ye çevrilir (1 kg/cm² = 98.0665 kPa).
- Ondalık ayracı nokta ya da virgül olabilir.
- Eski .xls ve .doc biçimleri okunmaz. Taranmış PDF ve görüntü karakter
  tanımayla okunur (Windows'ta), değerleri föyle karşılaştırın.

| Uyarı | Anlamı |
|---|---|
| Veri aktarımı: sütun başlığı tanınmadı | Başlık bulunamadı, ilk iki sayısal sütun alındı. |
| Veri aktarımı: birden çok çizelge | Uygun birden çok çizelge var, ilki alındı. |
| Veri aktarımı: basınç birimi çevrildi | Basınç kPa, MPa ya da bardan kg/cm²'ye çevrildi. |
| Veri aktarımı: düzeltme birimi çevrildi | Basınç düzeltmesi kg/cm²'ye çevrildi. |
| Veri aktarımı: satır atlandı | Basıncı ya da değeri okunamayan satırlar alınmadı. |

## Kitap örnekleri

Yeni proje boş başlar. Tam deney formları **Örnekler** sayfasından yüklenir,
kalibrasyonlar projeye, deneyler seçili kuyuya eklenir. Aynı adlı kalibrasyon
varsa yenisi eklenmez, deney her çağrıda eklenir. Kaynak kalibrasyonun
açıklamasında ve deneyin notlarında yazar. Bütün örnekler
Örnekler ve kaynakları sayfasındadır.

| Örnek | Gelen kayıtlar | Kaynak |
|---|---|---|
| Örnek-4 | DSK-1 (2.00 m) ve BT-AL 03 (7.50-9.00 m), düzeltme çizelgeleriyle | Yıldız vd. 2022, Şekil 5.17 ve 5.21 |
| Örnek-5 | ÖRNEK-1 kalibrasyonu ile ÖRNEK-2 (5.70 m) ve Çizelge 3.4 (7.20 m) deneyleri | Kayabaşı vd. 2016 |

Örnekler kitaptaki sayıları bire bir taşır, deneme ve karşılaştırma içindir.
Kendi deneyinizi girerken **Deney ekle** ile boş bir form açın.

## Ne zaman tekrarlanır

- Her on deneyde (kitap madde 2.1, 2.3, 2.4)
- Hortumlar değiştirildiğinde, suya antifriz katıldığında
- Sonda patladığında ya da değiştirildiğinde, lastik değiştirildiğinde
- Cihaz uzağa taşındığında, ortam sıcaklığı değiştiğinde
- Her yeni proje başında
- Basınç kalibrasyonu ilke olarak her kuyunun başında

Bir kalibrasyon ondan fazla deneyde kullanılırsa yazılım "Kalibrasyon: çok deneyde kullanılıyor"
uyarısı verir. Deney tarihi kalibrasyon tarihinden önceyse "Kalibrasyon: deney kalibrasyondan önce yapılmış" uyarısı
verir.

Yarıklı boru ya da çelik kaplama kullanılıyorsa bütün kalibrasyonlar sonda aynı
kılıfın içindeyken yapılır (kitap madde 2.3).
