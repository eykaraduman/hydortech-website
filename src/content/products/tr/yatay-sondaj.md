---
name: "Yatay Sondaj"
tagline: "Yol ve demiryolu altından itilen çelik kılavuz borunun statik hesabı, tahkikleri ve PDF hesap raporu"
summary: "Yatay sondajla geçirilen çelik kılavuz borunun hesabı: DSİ HY-01 R02 (2023) yönergesinin yöntemiyle yalnız basınçta çalışan zemin yayları ve doğrusal olmayan çözüm, Terzaghi zemin yükü, karayolu ve demiryolu trafiği, gerilme, deformasyon, burkulma, itme ve izolatör tahkikleri."
status: yayinda
platforms: [Windows]
facts:
  - { label: "Sürüm", value: "3.0.0" }
  - { label: "Platform", value: "Windows 10 ve 11 (64 bit)" }
  - { label: "Arayüz dili", value: "Türkçe" }
  - { label: "Rapor çıktısı", value: "PDF; eski yöntem için Excel" }
  - { label: "Hesap yöntemi", value: "DSİ HY-01 R02 (2023); eski SAP2000 eklentisinin yöntemi" }
  - { label: "SAP2000", value: "Gerekmez; .$2k aktarımı, v15 ile doğrudan çözüm" }
  - { label: "Lisans", value: "30 gün ücretsiz deneme; bilgisayara bağlı lisans" }
features:
  - DSİ HY-01 R02 (2023) yöntemi
  - Yalnız basınçta çalışan radyal zemin yayları, doğrusal olmayan çözüm
  - Terzaghi düşey zemin yükü, H30-S24 ve Cooper E80 trafik
  - İsteğe bağlı yeraltı suyu ve yüzme tahkiki
  - Gerilme, deformasyon, AWWA M11 burkulma, itme ve izolatör tahkikleri
  - PDF hesap raporu, SAP2000 aktarımı
trialUrl: "/yazilim/yatay-sondaj/deneme/"
resources:
  - { label: "Kullanım kılavuzu", href: "/yazilim/yatay-sondaj/kilavuz/" }
  - { label: "Sürüm notları", href: "/yazilim/yatay-sondaj/surum-notlari/" }
cover: ../../../assets/products/yatay-sondaj/ana-pencere.png
coverAlt: "Yatay Sondaj programının ana penceresi: solda girdiler, sağda tahkik kartları ve borunun şekil değiştirmesi"
screenshots:
  - src: ../../../assets/products/yatay-sondaj/kesit-tesirleri.png
    caption: "Tahkik kartları ve kesit tesirleri: halka üzerinde eğilme momenti diyagramı; moment çekme tarafına çizilir."
  - src: ../../../assets/products/yatay-sondaj/sekil-degistirme.png
    caption: "Şekil değiştirme: borunun yük altındaki büyütülmüş biçimi ve ilk biçimi."
  - src: ../../../assets/products/yatay-sondaj/yukler.png
    caption: "Yükler: gevşeyen zemin genişliği, düşey ve yanal zemin yükleri, trafik, boru ağırlığı, taban reaksiyonu ve yatak katsayısı; her biri bağıntısıyla."
  - src: ../../../assets/products/yatay-sondaj/gerilmeler.png
    caption: "Gerilmeler: her çubuğun çıktı istasyonlarında kesit tesirleri, iki yüzdeki gerilmeler ve emniyet gerilmesine göre kontrol."
  - src: ../../../assets/products/yatay-sondaj/deplasmanlar.png
    caption: "Deplasmanlar: her düğümün yatay ve düşey deplasmanı ile dönmesi."
  - src: ../../../assets/products/yatay-sondaj/pdf-rapor.png
    caption: "PDF rapor: program içinde önizlenen hesap raporu; girdiler değiştikçe yenilenir."
order: 6
---

## Ne işe yarar

Yol ve demiryolu altından yatay sondajla (itme yöntemiyle) geçirilen çelik kılavuz borunun kesiti, zemin ve trafik yükleri altında halka olarak hesaplanır. Program bu hesabı baştan sona yapar: yükleri bulur, halkayı zemin yayları üzerinde çözer, tahkikleri yapar ve hesap raporunu hazırlar. Girdiler değiştikçe hesap kendiliğinden yenilenir.

## Hesap yöntemleri

**DSİ HY-01 R02 (2023).** Yeni projeler, DSİ'nin Yatay Sondaj Projeleri Örnek Hesap Yönergesindeki yöntemle başlar:

- Boru, rijit mesnet olmadan zeminle çevrili bir halka olarak modellenir. Zemin yalnız basınçta çalışan radyal yaylarla temsil edilir; çekmeye düşen yaylar hesaptan çıkar.
- Bütün yükler tek bir doğrusal olmayan statik durumda birlikte çözülür.
- Düşey zemin yükü Terzaghi kemerlenmesiyle hesaplanır. Örtü yüksekliği gevşeyen zemin genişliğinden küçükse (sığ tünel) zeminin tam ağırlığı alınır.
- Zemin yayları çubuk boyunca yayılı ya da düğümlerde toplanmış olarak seçilebilir.

**Eski yöntem.** Eski SAP2000 v15 eklentisinin yöntemi de programdadır: sabit mesnetli halka, Marston dolgu yükü ve doğrusal analiz. Eski projeleri yeniden üretmek için korunmuştur.

## Yükler

- **Trafik:** karayolu (H30-S24), demiryolu (Cooper E80) ya da elle girilen yük.
- **Yeraltı suyu (isteğe bağlı):** su altında zemin batık alınır, su basıncı boruya ayrıca etkir ve yüzme tahkiki yapılır. Bu seçenek yönergenin kabullerinin dışındadır ve açıkça işaretlenir.
- Zemin üstü sürşarj, boru ağırlığı ve taban reaksiyonu.

## Tahkikler

Her tahkik bir kartta değeri, sınırı ve durumuyla gösterilir:

- Enkesit gerilmesi (σ = N/F ∓ M/W) ve emniyet gerilmesi
- Deformasyon: en büyük deplasman ile izin verilen deformasyon
- İtme kuvvetinden eksenel gerilme ve çok eksenli gerilme
- AWWA M11'e göre burkulma
- İzolatörlü iç borunun kılavuz boruya sığması
- Yeraltı suyu varsa yüzme
- Bilgi amaçlı: Euler burkulması ve itme duvarında zımbalama

## Rapor

PDF hesap raporu girdileri, yük hesabını, modeli, kesit tesiri diyagramlarını, tahkikleri ve itme duvarı ile izolatör krokilerini içerir. Rapor program içinde önizlenir. Eski yöntem için eski eklentinin Excel şablonu da doldurulabilir.

## SAP2000 ile birlikte

Program SAP2000 olmadan çalışır. Hesap modeli SAP2000 metin dosyası (.\$2k) olarak kaydedilir ve SAP2000 v15 ve sonraki sürümlerde açılır. Bilgisayarda SAP2000 v15 kuruluysa program modeli doğrudan kurar, çözer ve SAP2000'i açık bırakır.

İki yöntemin sonuçları SAP2000 v15 çözümleriyle karşılaştırılarak doğrulanmıştır.

## Deneme ve lisans

Program ilk kurulduğu bilgisayarda 30 gün bütün işlevleriyle çalışır. Lisans için programdaki makine kodu bize gönderilir; lisans o bilgisayara bağlanır.

[Deneme sürümü isteyin](/yazilim/yatay-sondaj/deneme/). Lisans ve fiyat için [bizimle iletişime geçin](/iletisim/).
