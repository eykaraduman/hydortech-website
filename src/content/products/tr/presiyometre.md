---
name: "Presiyometre"
tagline: "Ménard presiyometre deneyinin değerlendirilmesi, taşıma gücü, oturma ve sonuç raporu tek programda"
summary: "Arazi okumalarından sonuç raporuna kadar presiyometre işinin tamamı: kalibrasyon düzeltmeleri, düzeltilmiş deney eğrisi, EM ve PL değerleri, sığ temellerde taşıma gücü ve oturma hesabı, korelasyonlar ve PDF ya da Word rapor."
status: beta
platforms: [Windows, macOS, Linux]
facts:
  - { label: "Sürüm", value: "0.9.0" }
  - { label: "Platform", value: "Windows, macOS, Linux" }
  - { label: "Arayüz dili", value: "Türkçe" }
  - { label: "Rapor çıktısı", value: "PDF, Word (DOCX)" }
  - { label: "Standartlar", value: "TS EN ISO 22476-4, ASTM D4719-20" }
  - { label: "Lisans", value: "1 hafta ücretsiz deneme; sürekli ya da süreli lisans" }
features:
  - Hacim ve basınç kalibrasyonu
  - Düzeltilmiş deney eğrisi, P0, Pf, PL ve EM
  - Föy aktarımı (PDF, Excel, Word, taranmış görüntü)
  - Ménard yöntemiyle taşıma gücü ve oturma
  - Ampirik korelasyonlar ve kaynakları
  - PDF ve Word rapor, deney logları
trialUrl: "/yazilim/presiyometre/deneme/"
resources:
  - { label: "Kullanım kılavuzu", href: "/yazilim/presiyometre/kilavuz/" }
  - { label: "Sürüm notları", href: "/yazilim/presiyometre/surum-notlari/" }
cover: ../../../assets/products/presiyometre/ana-pencere.png
coverAlt: "Presiyometre programının ana penceresi: soldaki menü ve taşıma gücü ekranı"
screenshots:
  - src: ../../../assets/products/presiyometre/deney-egrisi.png
    caption: "Deney formu ve düzeltilmiş presiyometre eğrisi: ham veri, düzeltilmiş eğri, doğrusal kısım ve limit basınç."
  - src: ../../../assets/products/presiyometre/kalibrasyon.png
    caption: "Hacim düzeltmesi ve basınç kalibrasyonu çizelgeleri, grafikleriyle birlikte."
  - src: ../../../assets/products/presiyometre/tasima-gucu-yatay.png
    caption: "Taşıma gücü: derinlik bantları, eşdeğer net limit basınç ve PL*, EM derinlik profilleri."
  - src: ../../../assets/products/presiyometre/oturma-yatay.png
    caption: "Oturma: derinlik dilimleri, harmonik modüller, şekil faktörleri ve reolojik katsayı."
  - src: ../../../assets/products/presiyometre/korelasyonlar.png
    caption: "Korelasyonlar: PL* ve EM ile bulunan zemin parametreleri, her bağıntının kaynağıyla."
  - src: ../../../assets/products/presiyometre/ozet.png
    caption: "Özet: bütün kuyuların ve temel derinliklerinin sonuçları tek çizelgede."
  - src: ../../../assets/products/presiyometre/ornekler.png
    caption: "Örnekler: programın örnek projeleri ile kitap ve literatürden alınmış çözümlü örnekler."
order: 10
---

## Ne işe yarar

Presiyometre deneyinin değerlendirilmesi çoğu zaman birbirine bağlı Excel dosyaları arasında yürür: kalibrasyon bir dosyada, deney eğrisi bir başkasında, taşıma gücü ve oturma üçüncüsünde. Bir değer değiştiğinde hepsini elle güncellemek gerekir.

Presiyometre bu işi tek programda toplar. Bir projede birden çok sondaj kuyusu, her kuyuda birden çok temel derinliği tutulur. Her değişiklikte bütün kuyular yeniden hesaplanır, sonuçlar raporla birlikte güncellenir.

## İş akışı

1. **Veri girişi.** Proje bilgileri, kuyular, temel boyutları, yeraltı suyu ve zemin tabakaları girilir.
2. **Kalibrasyon.** Sonda takımının hacim ve basınç (membran) kalibrasyonu girilir ya da dosyadan aktarılır.
3. **Deney eğrisi.** Deney formları elle girilir, Excel'den yapıştırılır ya da föylerden aktarılır. Program hidrostatik basınç, membran ve hacim düzeltmelerini uygular, düzeltilmiş eğriden P0, Pf, PL ve EM değerlerini bulur.
4. **Taşıma gücü ve oturma.** Ménard yöntemiyle her kuyunun her temel derinliği için emniyetli taşıma gücü, oturma ve servis basıncı hesaplanır.
5. **Özet ve denetim.** Bütün kuyuların sonuçları karşılaştırılır. Uyarı paneli projedeki geçersiz alanları, kalibrasyon ve deney sorunlarını tek yerde listeler, tıklanan uyarı ilgili ekrana götürür.
6. **Rapor.** Rapor önizlenir, PDF ya da Word olarak kaydedilir.

## Deney föylerini içe aktarma

Arazide ya da büroda doldurulmuş föyler deney olarak doğrudan kuyulara eklenir. Program PDF, Excel, Word, CSV ve görüntü dosyalarını okur. Taranmış föyler karakter tanımayla (OCR) okunur.

Föyün kendi PL ve EM değerleri programın hesabıyla yan yana gösterilir. Tutarsız sütunlar, azalan hacim okumaları ve föydeki hesap hataları aktarmadan önce işaretlenir.

## Hesap yöntemleri ve kaynaklar

- Deney değerlendirmesi **TS EN ISO 22476-4** ve **ASTM D4719-20** standartlarına göre yapılır.
- Taşıma gücü **Ménard yöntemiyle** hesaplanır. k katsayısı Ménard ya da Baguelin abağından eşdeğer gömülme (he) ile okunur. NF P94-261 yöntemi de seçilebilir.
- Oturma Ménard yöntemiyle hesaplanır. Reolojik katsayı ve şekil faktörleri çizelgelerden okunur.
- **Korelasyonlar** ekranı drenajsız kayma dayanımı, kayma direnci açısı, deformasyon modülleri, yatak katsayısı, CPT ve SPT değerlerini ampirik bağıntılarla bulur. Her bağıntının özgün yayını ve okunduğu kitap sayfası yazılır.

Hesapta kullanılan her formül, çizelge ve abak programın yardımında kaynağıyla birlikte gösterilir. Aynı bilgiler raporun ekine de basılır. Yöntemi denetlemek isteyen biri sonucun nereden geldiğini görebilir.

## Rapor

Sonuç raporu giriş, deney sonuçları, taşıma gücü, oturma, sonuç özeti, derinlik profili grafikleri ve deney loglarından oluşur. Formüller, abaklar ve korelasyonlar ekte yer alır. Ekrandaki önizleme kaydedilecek PDF'in kendisidir.

Kurum adı ve logosu ayarlardan girilir; rapor sayfalarına, deney föyüne ve loglara basılır. Şablonlu raporda raporun yazısı düzenlenebilir bir şablon dosyasındadır. Sayılar, çizelgeler ve şekiller projeden gelir. Böylece rapor kurumun kendi biçimine uyarlanabilir.

## Günlük kullanımda kolaylık

- Çizelgelere Excel ya da Word'den doğrudan yapıştırma
- Son 100 adımı geri alma
- Elektrik kesintisine karşı dakikada bir otomatik kurtarma kaydı
- Açık ve koyu tema; dar pencerede kendini düzenleyen ekranlar
- Her ekranda **F1** ile o ekranın yardımı
- Kitaplardan ve literatürden alınmış çözümlü örnekler; programın sonucunu kaynağın sonucuyla karşılaştırma imkânı

## Deneme ve lisans

Program ilk açılıştan sonra bir hafta bütün işlevleriyle çalışır. Deneme bitince salt okunur olur: projeler açılır ve sonuçlar görülür, ama kayıt ve rapor alınamaz. Lisans bilgisayara bağlıdır, sürekli ya da süreli olarak verilir.

[Deneme sürümü isteyin](/yazilim/presiyometre/deneme/). Lisans ve fiyat için [bizimle iletişime geçin](/iletisim/).
