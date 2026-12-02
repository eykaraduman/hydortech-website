---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Katsayılar"
order: 26
kimlik: "referans.katsayilar"
kaynak: "26-katsayilar.md"
---
## Ne işe yarar

Kenar menüsündeki **Araçlar > Katsayılar** sayfası taşıma gücü ve oturma
hesabının okuduğu katsayıları projeden bağımsız okur. Girdiyi değiştirince
okunan değer yazar ve grafikte kırmızı noktayla işaretlenir. Girdiler projeye
yazılmaz, açık projenin hesabı değişmez.

Değerler programın hesapta kullandığı işlevlerden okunur. Sayfada okunan değer
ile aynı girdilerle yapılan hesabın değeri aynıdır.

## Kartlar

| Kart | Girdiler | Okunan |
|---|---|---|
| Taşıma gücü katsayısı k | Zemin sınıfı, temel tipi, PLe* (kg/cm²), gömülme D, genişlik B, dikdörtgen temelde uzunluk L | k, abağın apsisi D/B |
| Reolojik katsayı α | Zemin türü, Em/PL* oranı | α ve çizelge aralığı |
| Şekil faktörleri λc ve λd | Temel tipi, şerit ve dikdörtgen temelde L/B | λc ve λd |
| Oturma artış oranı | Df/B | Artış oranı (%) |

## Taşıma gücü katsayısı k

k Baguelin abağından okunur
(k: Baguelin abağı). Apsis gömülmenin temel
genişliğine oranı D/B'dir. Gömülme, taşıma gücü ekranındaki seçime göre
eşdeğer gömülme he ya da temel derinliği Df'dir. Bu sayfada değer doğrudan
girilir.

- Her zemin sınıfında eğriler net limit basınca göre ayrıdır. PLe* iki eğrinin
  arasındaysa k basınçla doğrusal ara değerle bulunur. Grafikte komşu iki
  eğrinin değeri boş daireyle gösterilir.
- Dikdörtgen temelde şerit ve kare eğrileri ayrı okunur, k bunların arasında
  B/L ile bulunur: k = k_şerit + (k_kare − k_şerit)·B/L. İki abak da işaretli
  gösterilir.
- Okunan nokta yatay eksenin başına yakınsa abağın o bölgesi büyütülerek
  gösterilir.

## Reolojik katsayı α

α zemin türü ve Em/PL* oranıyla çizelgeden okunur
(Reolojik katsayı). Kayada α ayrışma
durumuna bağlıdır, oran kullanılmaz ve grafik gösterilmez.

## Şekil faktörleri λc ve λd

Daire ve kare temelin değerleri sabittir. Şerit ve dikdörtgen temelde değerler
L/B ile komşu çizelge noktaları arasında doğrusal okunur, L/B 20'nin üstünde
sabittir (Şekil faktörleri).

## Oturma artış oranı

Df/B 1'den küçükse oran 20·(1 − Df/B) yüzdedir, 1 ve üstünde artış uygulanmaz
(Oturma artış oranı).
