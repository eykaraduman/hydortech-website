---
# Bu dosya scripts/kilavuz-aktar.mjs ile Kutu Menfez Statik yardımından üretilir. Elle değiştirmeyin.
title: "Betonarme tasarım kuralları"
order: 11
kimlik: "betonarme-tasarim-kurallari"
kaynak: "yardim.md # Betonarme tasarım kuralları"
---
Tasarım 1 m genişliğindeki şerit için yapılır. Eğilme donatısı üyelerin bağlantı yüzleri arasında hesaplanır. Vuteli kesitlerde gerçek kesit yüksekliği kullanılır. Eksenel çekme varsa gereken donatıya eklenir, eksenel basıncın olumlu etkisi hesaba katılmaz. Donatı, Ø12–Ø25 çaplarından ve 100–250 mm aralıklarından, bütün kesitlerde yeten en küçük alanlı seçenek olarak seçilir.

## AASHTO LRFD

- φ<sub>f</sub> = 0.90 (çekme donatısının birim uzaması 0.005'ten küçükse azaltılır), kesmede φ<sub>v</sub> = 0.85.
- En az donatı: φM<sub>n</sub> ≥ min(1.33M<sub>u</sub>, M<sub>cr</sub>). Her yüze ayrıca 5.10.8 sıcaklık-rötre donatısı.
- Çatlak kontrolü 5.6.7, aralık ≤ min(1.5h, 450 mm).
- Kesme: dolgusu 0.6 m ve daha fazla olan döşemelerde 5.12.8.6, diğer üyelerde β = 2 ile 5.7.3.3.

## TS500

- f<sub>cd</sub> = f<sub>ck</sub>/1.5, f<sub>yd</sub> = f<sub>yk</sub>/1.15.
- **Tavan ve taban** tek doğrultuda çalışan plaktır (11.2.3). Çekme alan yüzde eğilme donatısı oranı en az 0.002, aralık ≤ min(1.5h, 200 mm).
- **Kenar ve orta duvarlar** betonarme duvardır (12.3). İki yüzdeki düşey donatının toplamı en az 0.0015·A<sub>g</sub>, her yüze yarısı konur. Aralık ≤ min(1.5h, 300 mm).
- **Dağıtma donatısı:** plaklarda her yüzde asal donatının en az 1/5'i (aralık ≤ 300 mm), duvarlarda her yüzde 0.00075·b·h yatay donatı.
- Kesme: V<sub>d</sub> ≤ V<sub>cr</sub> = 0.65·f<sub>ctd</sub>·b·d ve V<sub>d</sub> ≤ 0.22·f<sub>cd</sub>·b·d.
- Çatlak genişliği 13.3.2: ω = 1.3·(A<sub>t</sub>·c)<sup>1/3</sup>·σ<sub>s</sub>·10⁻⁵ ≤ ω<sub>max</sub>.
