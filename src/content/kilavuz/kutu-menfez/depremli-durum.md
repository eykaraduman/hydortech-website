---
# Bu dosya scripts/kilavuz-aktar.mjs ile Kutu Menfez Statik yardımından üretilir. Elle değiştirmeyin.
title: "Depremli durum"
order: 12
kimlik: "depremli-durum"
kaynak: "yardim.md # Depremli durum"
---
**Depremli durumu incele** işaretlenince iki deprem yük durumu eklenir: EQ1 (soldan sağa) ve EQ2 (sağdan sola). Deprem etkisi yatay sismik katsayı k<sub>h</sub> ile eşdeğer statik yöntemle alınır. Düşey sismik katsayı sıfırdır.

## Deprem yükleri

- Yapının bütün elemanlarında atalet kuvveti k<sub>h</sub>·W.
- Tavandaki dolgunun atalet kuvveti k<sub>h</sub>·EV.
- İtilen kenar duvarda toprak itkisinin Mononobe-Okabe artışı ΔK = K<sub>ae</sub> − K<sub>a</sub>.

## Deprem kuvvetini karşılayan zemin direnci

Deprem kuvvetlerinin toplamı zeminle dengelenir. Üç yöntemden biri seçilir:

- **Taban sürtünmesi:** toplam kuvvet taban boyunca düzgün yayılı bir sürtünme kuvvetiyle karşılanır. Raporda gereken sürtünme katsayısı tan(2φ/3) ile karşılaştırılır.
- **Karşı duvarda pasif direnç:** önce karşı kenar duvardaki pasif direnç kullanılır, yetmeyen kısım taban sürtünmesiyle karşılanır. Pasif direnç η katsayısıyla azaltılır (η = 0 pasif direnci yok sayar, η = 1 tam alır).
- **Yatay zemin yayları:** tabana ve karşı duvara yatay yaylar konur. Yay katsayıları k<sub>x,taban</sub> ve k<sub>x,duvar</sub> girdileriyle verilir.

## Kombinasyonlar

- **AASHTO Extreme Event I:** EXTREME_1A, 1B, 2A, 2B. Hareketli yük 0.5 katsayısıyla.
- **TS500:** TSD_iA = G + H + Q + EQi, TSD_iB = 0.9G + H + EQi.

Depremli kombinasyonlar taşıma zarflarına katılır, kullanım zarflarına katılmaz.
