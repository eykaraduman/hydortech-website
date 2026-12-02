---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Deney föyü içe aktarma"
order: 14
kimlik: "kalibrasyon.foy-aktarimi"
kaynak: "14-foy-aktarimi.md"
---
## Ne işe yarar

Arazide ya da büroda doldurulmuş presiyometre föylerindeki okumaları deney olarak
kuyulara ekler. Föyün kendi değerlendirmesi (PL, EM) programınkiyle yan yana
gösterilir, ayrılan föy aktarılmadan önce görülür.

Açmak için **Dosya > Deney föyü içe aktar** ya da Kalibrasyon bölümünün Deney
eğrisi sekmesinde **Föy aktar** düğmesi kullanılır. Birden çok dosya birlikte seçilebilir.

## Aktarım penceresi

Dosyalar okunurken pencerede ilerleme çubuğu görünür. Okunan her föy
çizelgede bir satırdır:

| Sütun | İçerik |
|---|---|
| İşaret kutusu | İşaretli föy aktarılır. Hepsi işaretli gelir. |
| Sayfa | Föyün dosyadaki yeri: sayfa, çalışma sayfası ya da çizelge |
| Kuyu, Derinlik, Kademe | Föyden okunan kuyu adı, deney derinliği ve kademe sayısı |
| PL föy, PL program | Föyün yazdığı ve programın bulduğu limit basınç |
| EM föy, EM program | Föyün yazdığı ve programın bulduğu modül |
| Durum | Yeşil işaret föyle uyumlu, sarı işaret dikkat. Hesaplanamayan föyde neden yazar. |

Satır seçilince sağda föyün uyarıları ve aktarımda verilen kararlar
(hidrostatik kabulü, doğrusal kısım, yeniden kurulan okumalar) listelenir.
**Aktar** işaretli föyleri ekler, en az bir föy işaretliyken etkindir.
**Vazgeç** hiçbir şey eklemeden kapatır. Aktarım **Düzen > Geri al** ile geri
alınır.

## Okunan biçimler

| Biçim | Not |
|---|---|
| PDF | Excel ya da Word'den basılan föy metin katmanından okunur. Taranmış föy karakter tanımayla okunur. |
| Görüntü (.jpg, .png, .tif, .bmp) | Karakter tanımayla okunur. |
| Excel (.xlsx, .xlsm) | Bütün çalışma sayfaları okunur. |
| Word (.docx) | Paragraflar ve çizelgeler okunur. |
| CSV, TXT | Noktalı virgül, sekme ya da virgülle ayrılmış. |

Eski .xls ve .doc dosyalarını .xlsx ve .docx olarak kaydedin.

## Taranmış föy

Metin katmanı olmayan PDF (taranmış ya da fotoğraftan yapılmış) ve görüntü
dosyası karakter tanımayla (OCR) okunur. Program her sayfayı görüntüye çevirir,
çizelge çizgilerini siler ve yazıyı konumlarıyla okur. Sonra föy metinli PDF
gibi çözümlenir. Sayfa başına bir iki saniye sürer, okuma sırasında pencerede
ilerleme çubuğu görünür.

- **Tarama çözünürlüğü:** 300 DPI önerilir. Bir deneme föyünün 29 sayfasında
  300 DPI taramada bütün okumalar, deney derinliğinin 29'da 24'ü doğru okundu.
  200 DPI'da okumaların yüzde 96'sı, derinliğin yarısı doğru çıktı.
- **Denetim:** karakter tanımayla okunan her deney "Föy: karakter tanımayla
  okundu" uyarısını taşır. Aktarmadan önce okumaları, kuyu adını ve derinliği
  föyle karşılaştırın. Bulunamayan derinlik için ayrıca uyarı çıkar, derinliği
  elle girin.
- **Kuyu adı** küçük yazıda ve alt çizgide hatalı okunabilir ("SK_AB-6" yerine
  "SK"). Yanlış okunan ad yeni bir kuyu açar. Kuyu sütununu föyle
  karşılaştırın, gerekirse aktarımdan sonra kuyunun adını Veri girişinde
  düzeltin.
- Karakter tanıma bu sürümde yalnız Windows'ta çalışır. Linux ve macOS'ta
  taranmış föy için föyün Excel ya da Word hâlini kullanın.

## Föy düzeni

Föyün belirli bir düzende olması gerekmez. Program çizelgeyi ve föy bilgilerini metnin
konumundan bulur:

- **Çizelge.** Çoğu hücresi sayı olan art arda satırlar. Bir sayfada birden çok
  föy olabilir.
- **Sütunlar** başlıklarından tanınır, Türkçe ya da İngilizce: deney basıncı,
  15, 30 ve 60 saniye hacim okuması, hidrostatikli basınç, hacim düzeltmesi,
  düzeltilmiş hacim, membran düzeltmesi, düzeltilmiş basınç. Başlık birkaç satıra
  bölünebilir, birleştirilmiş hücre olabilir. Süresi yazılmamış tek hacim sütunu
  60 saniye okuması sayılır.
- **Birim.** Başlıkta bar, kPa ya da MPa yazıyorsa basınç kg/cm²'ye çevrilir.
- **Föy bilgileri.** Kuyu no, deney derinliği, tarih, manometre yüksekliği, sonda,
  presiyometre türü, sonda hacmi, firma, proje, deney yeri ve deneyi yapan
  etiketlerinden bulunur. Aynı alanın başka yazımları da tanınır: deney seviyesi,
  manometrenin yüksekliği, V0 hacim değeri, teknisyen. Değer etiketin sağındadır,
  yoksa altındadır. "Kuyu No: SK-1" gibi aynı hücrede de olabilir.
- **Derinlik** aralık yazılmışsa ("2,00-4,00") deney derinliği aralığın ortasıdır.
- **Sonda** BX, AX, NX gibi yazılmışsa çap TS EN ISO 22476-4 Kapsam Not 2 ve
  Çizelge 1'den alınır: AX 44 mm, BX 58 mm, NX 74 mm.

Başlık hiç tanınmazsa sütunlar sırayla basınç ve hacim kabul edilir, föy uyarıyla
işaretlenir.

## Aktarım seçenekleri

- **Föydeki düzeltmelerden kalibrasyon kaydı kur.** Föyde hacim düzeltmesi ile
  membran düzeltmesi yazıyorsa her deney için bir kalibrasyon kaydı açılır. Hacim
  düzeltmesi ham basınçla okunan çizelge, membran düzeltmesi ham hacimde okunan
  basınç kalibrasyonu olur. Program föyün düzeltilmiş eğrisini böylece bire bir
  üretir. Kapatılırsa ya da föyde düzeltme yoksa **Düzeltmesiz föylerde
  kalibrasyon** kutusunda seçilen kalibrasyon kullanılır.
- **Tutarsız föyde okumaları düzeltilmiş sütunlardan kur.** Aşağıya bakın.
- **Deney sonuçlarına da yaz.** Her deneyin PL − P0 ve EM değeri kuyunun deney
  sonuçları çizelgesine yazılır.

Hidrostatik kabulü föyün hidrostatikli basınç sütunundan çıkarılır: fark sıfırsa
eklenmez, manometre yüksekliğinin 0.1 katıysa yalnız manometre, derinlik de
katılmışsa manometre ve derinlik (Kayabaşı vd. 2016 bağıntı 2.1).

Föyün belirlediği P0 ve Pf çizelgedeki bir kademeyi tutuyorsa doğrusal kısım o
kademelerle elle seçilmiş olarak aktarılır. Tutmuyorsa otomatik bulunur.

Kuyu föydeki adla aranır. Yoksa yeni kuyu açılır, föyde kuyu yazmıyorsa deney
seçili kuyuya eklenir.

## Föy denetimleri

Program föyün kendi sütunlarını birbiriyle karşılaştırır:

| Uyarı | Anlamı |
|---|---|
| Föy: hacim sütunları tutarsız | Düzeltilmiş hacim, okuma eksi hacim düzeltmesini tutmuyor. |
| Föy: basınç sütunları tutarsız | Düzeltilmiş basınç, hidrostatikli basınç eksi membran düzeltmesini tutmuyor. |
| Föy: düzeltilmiş basınç sınırlanmış | Föy ilk kademelerde eksi çıkan düzeltilmiş basıncı sınırlamış. Program sınırlamaz. |
| Föy: hacim okuması azalıyor | Basınç artarken hacim okuması azalmış. |
| Föy: hidrostatik basınç tutarsız | Hidrostatik basınç kademeden kademeye farklı artıyor. |
| Föy: okumalar yeniden kuruldu | Okumalar düzeltilmiş sütunlardan yeniden kuruldu. |
| Föy: karakter tanımayla okundu | Föy taranmış, değerler karakter tanımayla okundu. Föyle karşılaştırın. |

Hacim tutarsızsa föyün ham okuma sütunu çoğu zaman başka bir föyden kalmıştır,
föyün eğrisi ve değerleri ise düzeltilmiş sütunlardan hesaplanmıştır. Seçenek
açıksa okumalar düzeltilmiş hacim artı hacim düzeltmesinden, tutmayan kademelerin
basıncı düzeltilmiş basınç artı membran düzeltmesi eksi hidrostatik basınçtan
kurulur.

## Karşılaştırma

Programın EM'i föyünkinden yüzde 3'ten, PL'si yüzde 10'dan fazla ayrılırsa föy "dikkat"
işareti alır. PL farkı çoğunlukla uzatma yönteminden gelir, yöntem deney ekranında
değiştirilebilir (TS EN ISO 22476-4 D.4).
