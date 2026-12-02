---
# Bu dosya scripts/kilavuz-aktar.mjs ile Kutu Menfez Statik yardımından üretilir. Elle değiştirmeyin.
title: "Girdiler"
order: 2
kimlik: "girdiler"
kaynak: "yardim.md # Girdiler"
---
Bütün uzunluklar metre, yükler ton (t) cinsindendir. Betonarme tasarım girdileri MPa ve mm ile verilir.

## Rapor başlığı

Proje, yüklenici, kapsam, yapan ve kontrol eden bilgileri raporun ilk sayfasındaki başlığa yazılır. Tarih takvimden seçilir. **Raporda göster** işareti kaldırılırsa raporda tarih yerine "—" yazılır.

## Geometri

- **Göz sayısı, n:** 1 ile 4 arasında.
- **Göz iç genişliği B ve iç yüksekliği H:** iç ölçülerdir. Model eksenleri bunlara kalınlıkların yarısı eklenerek bulunur.
- **Tavan, taban, kenar duvar ve orta duvar kalınlıkları.**
- **Üst vute G<sub>x</sub>, G<sub>y</sub>:** tavan ile duvarların birleştiği köşelerdeki vutenin genişliği ve yüksekliği. İkisi de sıfırsa üst vute yoktur.
- **Alt vute G<sub>x,alt</sub>, G<sub>y,alt</sub>:** taban ile duvarların birleştiği köşelerdeki vute. İkisi de sıfırsa alt vute yoktur.
- **Taban yay aralığı:** zemin yaylarının aralığı. Taban her durumda en çok 0.10 m'lik parçalara bölünür, daha küçük bir değer verilirse o kullanılır.

## Dolgu ve zemin

- **Dolgu yüksekliği, H<sub>d</sub>:** tavanın üstündeki dolgu.
- **Yatak katsayısı:** tabanın altındaki düşey zemin yaylarının katsayısı (t/m³).
- **İçsel sürtünme açısı φ ve dolgu birim hacim ağırlığı.**
- **Toprak itkisinde K<sub>o</sub> yerine K<sub>a</sub>:** işaretlenirse yanal itki sükûnetteki itki katsayısı yerine aktif itki katsayısıyla hesaplanır.
- **Dolguda kemerlenme:** işaretlenirse düşey dolgu yükü kemerlenme etkisi hesaba katılarak azaltılır.

## Beton (analiz)

Beton birim hacim ağırlığı, elastisite modülü ve Poisson oranı yalnız çözümleme (zati ağırlık ve rijitlik) için kullanılır. Beton dayanımı "Betonarme tasarım" kartında verilir.

## Hareketli yük (AASHTO)

- **Kamyon:** H20-S16 ya da H30-S24.
- **Yol ve şerit genişliği:** şerit sayısını ve çoklu bulunuş katsayısını (m) belirler.
- **Hareketli yükü ihmal et:** işaretlenirse hareketli yük (LL) ve hareketli yük sürşarjı (LS) hesaba katılmaz.
- **Dolgu yokken teker yükü tekil:** H<sub>d</sub> = 0 iken teker yükleri tekil kuvvet olarak gezdirilir. İşaretsizse yayılı yük olarak alınır.

Darbe katsayısı (IM) ve tekerlek yükünün dolgu içinde yayılması dolgu yüksekliğine göre program tarafından bulunur.

## Diğer yükler

- **Kaplama (sürşarj) yükü, q:** yol kaplamasından gelen düzgün yayılı yük (ES).
- **Menfez içinde su var:** işaretlenirse gözlerin içindeki su basıncı (WA) hesaba katılır.

## Deprem

**Depremli durumu incele** işaretlenince deprem girdileri açılır. Ayrıntılar için [Depremli durum](/yazilim/kutu-menfez/kilavuz/depremli-durum/) konusuna bakın.

## Betonarme tasarım

- **Beton dayanımı f<sub>ck</sub> = f'<sub>c</sub> ve donatı akma dayanımı f<sub>yk</sub>.**
- **Pas payları:** dış yüzler, iç yüzler ve taban alt yüzü için ayrı ayrı verilir.
- **AASHTO γ<sub>e</sub>:** çatlak kontrolü için maruz kalma katsayısı (sınıf 1: 1.00, sınıf 2: 0.75).
- **TS500 çatlak sınırı, ω<sub>max</sub>:** TS500 Çizelge 13.4'e göre. Toprağa gömülü ve içinden su geçen bir menfez için 0.2 mm (yapı dışı, nemli).
