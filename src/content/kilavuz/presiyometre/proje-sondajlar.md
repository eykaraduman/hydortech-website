---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Proje ve sondaj yönetimi"
order: 20
kimlik: "proje.sondajlar"
kaynak: "20-proje-ve-sondajlar.md"
---
## Ne işe yarar

Veri girişi ekranında projenin bilgileri, sondaj kuyuları, her kuyunun temeli,
zemin tabakaları ve deney sonuçları girilir. Bir proje birden çok kuyu içerir,
her kuyuda birden çok derinlikte deney vardır. Her değişiklikte bütün kuyular
yeniden hesaplanır.

## Yapı

    Proje                 proje bilgileri, hesap seçenekleri, rapor alanları
     |- Kalibrasyonlar    tarihli kayıtlar, kuyular arasında paylaşılır
     |- Sondaj kuyuları
         |- Temel         boyutlar, temel derinlikleri, derinlik başına hesap girdileri
         |- Zemin tabakaları
         |- Deney sonuçları   derinlik, PL*, Em
         |- Deneyler      ham okumalı deney formları

Her deney kullandığı kalibrasyonu adıyla işaret eder. Aynı gün aynı donanımla
açılan bütün kuyular tek kalibrasyon kaydını paylaşabilir. Taşıma gücü ve
oturma deney sonuçları çizelgesini kullanır. Ham okumalı deneylerin değerleri
bu çizelgeye Deney eğrisi sekmesinden aktarılır.

Proje `.pdsi` uzantılı bir dosyaya kaydedilir. Eski sürümün dosyası açılınca
yeni biçime çevrilir.

## Proje bilgileri

**Proje adı**, **İşveren**, **Yer** ve **Hazırlayan** raporun proje bilgilerinde ve
şablonlu raporun alanlarında kullanılır. **Notlar** sonuç raporunda proje bilgilerinin
altına paragraf olarak basılır. Kitap ve literatür örneklerinde kaynak ve
kaynağın kendi sonuçları buraya yazılır.

## Genel

Proje bilgilerinin altındaki **Genel** bölümünün değerleri bütün kuyuların
bütün temel derinlikleri için geçerlidir:

| Alan | Açıklama |
|---|---|
| Emniyet faktörü F | Emniyetli taşıma gücü k·PLe*/F ile bulunur |
| Oturma sınırı (cm) | Servis basıncının bulunduğu izin verilen oturma |

Taşıma gücü ve Oturma ekranları bu değerleri yalnız gösterir. Önceki sürümde
temel başına farklı girilmiş değerler proje açılınca projenin değerine
eşitlenir. Taşıma gücü katsayısı k bütün projelerde Baguelin abağından okunur,
eski proje dosyaları da öyle açılır.

## Sondaj kuyuları

Yeni proje kuyusuz açılır. Kuyu **Sondaj kuyuları** listesindeki **Ekle**
düğmesiyle açılır, **Sil** seçili kuyuyu siler. Örnek veri, deney sonucu
aktarımı, föy aktarımı ve deney ekleme kuyu yoksa kendisi bir kuyu açar. Son
kuyu da silinebilir.

| Alan | Açıklama |
|---|---|
| Kuyu adı | Projede tek olmalı, föy aktarımında kuyu bu adla aranır |
| Yeraltı suyu seviyesi (m) | Kuyu ağzından derinlik, sürşarj ve deney logunda kullanılır |
| Zemin yapısı | Homojen ya da heterojen, eşdeğer limit basınç ile oturma modüllerinin nasıl bulunacağı |
| Kuyu ağzı kotu (m) | Deney logunda yazar |
| Birim hacim ağırlık γ (g/cm³) | Sürşarj q0 hesabında kullanılır |
| Oturma artış oranı (%) | Sığ temelde oturmanın artırıldığı oran |
| Genel litoloji | Kuyuda geçilen birimlerin kısa özeti, tabaka girilmezse logda yazar |

Alanların altındaki **Zemin yapısına göre kullanılan bağıntılar** kutusu seçili
zemin yapısının taşıma gücü ve oturma bağıntısını gösterir. Heterojende PLe* üç
derinlik aralığının ortalamalarından bulunur, oturmada Ec = E1 alınır ve Ed dilimlerden
hesaplanır. Ed bağıntısı dolu dilim sayısına göre değişir, kutuda dört dilimli
biçimi görünür. Homojende PLe* temel tabanının 3R üstü ile 3R altı arasındaki
bütün deneylerin geometrik ortalamasıdır, oturmada Ec = Ed = Em alınır. Em temel
tabanı ile 16R altı arasındaki modüllerin harmonik ortalamasıdır. Rapor da
kuyunun zemin yapısına göre aynı bağıntıları basar.

**Artış oranını Df/B'den otomatik hesapla** işaretliyse oran temel
derinliğinin genişliğe oranından okunur: Df/B = 0 iken yüzde 20, 0.5 iken
yüzde 10, 1 ve üstünde 0
(Oturma artış oranı). İşaret
kaldırılırsa oran elle girilir.

**Homojen** zeminde oturma hesabı taban ile 16R altı arasındaki modüllerin
harmonik ortalamasını Ec ve Ed olarak alır. **Heterojen** zeminde modül
dilimlere ayrılır ([Oturma hesabı](/yazilim/presiyometre/kilavuz/hesap-oturma/)).

## Deney logu bilgileri

**Teknisyen**, **Kontrol**, **Deney tarihi** ve **Düşünceler** kuyunun deney
logunda yazar. Teknisyen ve kontrol aynı kuyudaki deneylerin föyünde de
görünür.

## Deney sonuçları

Çizelgede her satır bir deney derinliğidir: derinlik (m), net limit basınç
PL* ve modül Em (kg/cm²). Yalnız modül ölçülen derinlikte basınç hücresi boş
bırakılabilir. Sağda seçili kuyunun derinlik profili çizilir, kırmızı çizgi
seçili temel derinliğinin tabanıdır.

- **Satır ekle** sona satır açar. Sağ tuş menüsünde üste ya da alta satır
  ekleme, satır silme, derinliğe göre sıralama ve panodan yapıştırma vardır.
- **Örnek veri** seçili kuyuya örnek deney satırları yükler.
- **Temizle** kuyunun bütün deney satırlarını siler.
- Ham okumalı deneylerin değerleri Kalibrasyon bölümünün Deney eğrisi
  sekmesinden aktarılır
  ([Sonuçlara aktar](/yazilim/presiyometre/kilavuz/kalibrasyon-duzeltilmis-egri/#sonuclara-aktar)).

## Deney sonuçlarını dosyadan aktarma

Deney sonuçları çizelgesinin altındaki **Aktar...** düğmesi seçili kuyunun deney
sonuçlarını dosyadan okur:

- **Excel (.xlsx, .xlsm) ve CSV:** derinlik, net limit basınç ve modül
  sütunları başlıktan tanınır. Başlık yoksa ilk üç sütun alınır.
- **PDF presiyometre deney logu:** değerler logun derinlik ekseni boyunca
  yazılmıştır, program derinliği değerin konumundan bulur. Derinlik ekseni
  ("1.00, 2.00 ..." ya da "0, 1, 2 ...") sayfadaki düzenli artan sayılardan
  tanınır. Sütunlar başlıktaki sözcüklerden tanınır: modül (Ep, Em, elastik,
  deformasyon modülü), limit basınç (P1, PL) ve net limit basınç (net, PL*,
  P1-P0). Net limit basınç basamaklı profil olarak yazılmışsa her deneye en
  yakın değer alınır. Birden çok sayfa birlikte okunur.

Logdan okunan değerler yazıdan okunur, grafikteki noktalardan değil. Derinlik
yazının yerinden hesaplandığı için birkaç santimetre kayabilir: bütün deneyler
0.5 m'lik ızgaraya 0.2 m'den yakınsa derinlikler 0.5 m'ye yuvarlanır ve bunu
bir uyarı söyler. Okunan değerleri logla karşılaştırın. Taranmış (metin
katmanı olmayan) log okunmaz. Logda birim kg/cm² kabul edilir.

## Temel ve temel derinlikleri

Her kuyuda değerlendirilen temelin tipi, genişliği ve uzunluğu tektir.
Temel derinliği birden çok olabilir. Derinlikler bir çizelgede durur, her
satırda o derinliğin girdileri seçilir: temel derinliği Df, k için abak zemin
sınıfı, reolojik katsayı α için zemin türü ve en sonda proje yükü q (kg/cm²).

- **Ekle** en derin satırın 1 m altına yeni satır ekler, değerler hücrede
  düzeltilir, **Sil** satırı kaldırır. Çizelgede en az bir derinlik kalır.
- İlk satır ana derinliktir ("ana" yazar), deney logu onun temelini çizer.
- Zemin sınıfı, zemin türü ve proje yükü yalnız bu çizelgede
  girilir. Taşıma gücü ve Oturma ekranları seçili derinliğin değerini gösterir.
- Çizelgede seçilen satır, Taşıma gücü ve Oturma ekranlarında gösterilen
  temeldir. Kuyu şeridindeki derinlik seçimi de çizelgedeki seçimi değiştirir.
- Kendi girdisi seçilmemiş derinlik projenin öntanımlısını gösterir,
  çizelgede değiştirilince o derinliğe özgü olur.
- Silinen derinliğin taşıma gücü ve oturma girdileri de silinir,
  düzeltilen derinliğin girdileri yeni değere taşınır.

- Taşıma gücü ve oturma her derinlik için ayrı hesaplanır.
- Taşıma gücü ve oturma ekranlarında gösterilen derinlik kuyu şeridindeki
  derinlik seçicisinden seçilir. Seçici yalnız birden çok derinlik varsa görünür.
- Özet çizelgesinde ve raporlarda her derinlik ayrı satırdır.
- Deney logunun temel sütununda ana derinlik çizilir.

## Zemin tabakaları

Her kuyuya derinliğe göre zemin tabakaları girilir. Tabakalar deney logunun
zemin cinsi sütununa çizilir ve raporda kuyunun bölümünde çizelge olarak yer
alır.

- Derinlikler kuyu ağzından itibaren metredir.
- **Tabaka ekle** yeni tabakayı bir öncekinin altından başlatır.
- Tabaka girilmezse log sütununa genel litoloji metni yazılır.
- 20 m'lik log sayfasını aşan tabaka iki sayfada da görünür. Her sayfada
  tabakanın gerçek üst ve alt derinliği yazar.
- Tabaka çok inceyse tanımın tamamı sığmaz. Önce tanım kısalır, sonra derinlik
  aralığı düşer.

Liste denetlenir ve sorunlar tablonun altında gösterilir:

| Durum | Sonuç |
|---|---|
| Alt derinlik üst derinlikten büyük değil | Tabaka logda çizilmez |
| İki tabaka arasında boşluk | Uyarı verilir, tabakalar çizilir |
| İki tabaka üst üste biniyor | Uyarı verilir, tabakalar çizilir |
| Tanım boş | Uyarı verilir, yalnız derinlik aralığı yazılır |

5 mm altındaki boşluk ve bindirmeler yuvarlama farkı sayılır, bildirilmez.

## Alan denetimi

Geçersiz değer alanın çevresinde kırmızı çerçeveyle gösterilir. Fare alanın
üstüne gelince kısa ileti çıkar. Değer yine de yazılır, hesap onu olduğu gibi
işler. Aynı hatalar uyarı panelinde de listelenir.

| Alan | Denetim |
|---|---|
| Kuyu adı | Boş olamaz, başka kuyuda aynısı olamaz |
| Yeraltı suyu seviyesi | Eksi olamaz |
| Birim hacim ağırlık | 1 ile 3 g/cm³ arası |
| Temel derinliği | Eksi olamaz |
| Temel genişliği | Sıfırdan büyük |
| Temel uzunluğu | Dikdörtgen temelde genişlikten küçük olamaz |
| Deney derinliği | Eksi olamaz, aynı kuyuda aynı derinlik iki kez olamaz |
| Net limit basınç, modül | Girildiyse sıfırdan büyük |
