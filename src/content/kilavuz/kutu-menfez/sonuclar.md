---
# Bu dosya scripts/kilavuz-aktar.mjs ile Kutu Menfez Statik yardımından üretilir. Elle değiştirmeyin.
title: "Sonuçlar"
order: 3
kimlik: "sonuclar"
kaynak: "yardim.md # Sonuçlar"
---
## Özet kartları

Üst kartlar AASHTO ve TS500 için bütün yüzlere donatı seçilip seçilemediğini, hareketli yükün ve dolgu yükünün özetini gösterir. "UYGUN DEĞİL" görünüyorsa Donatı ve Kesme sekmelerinde uygun olmayan satırları inceleyin.

## Kesit tesirleri

Soldaki listeden bir yük durumu ya da zarf, sağdaki listeden eğilme momenti, eksenel kuvvet ya da kesme kuvveti seçilir. Diyagram bütün yapı üzerinde çizilir, en büyük değerler listelerin yanında yazar. Zarflarda en büyük ve en küçük değerler birlikte çizilir. Eksenel kuvvette çekme pozitiftir.

## Donatı

Tablonun üstündeki listeden AASHTO LRFD ya da TS500 seçilir. Her üyenin her yüzü için bir satır vardır:

- **s:** belirleyici kesitin üyenin başından uzaklığı. Taban ve tavanda soldan, duvarlarda alttan ölçülür.
- **h, d:** kesit yüksekliği ve etkili derinlik (mm).
- **M<sub>u</sub>, N<sub>u</sub>:** tasarım momenti ve eksenel çekme (1 m genişlik için).
- **A<sub>s</sub> dayanım, A<sub>s,min</sub>:** dayanım için gereken donatı ve en az donatı (mm²/m).
- **Seçilen, A<sub>s</sub>:** seçilen çap ve aralık ile alanı.
- **Çatlak:** AASHTO'da donatı gerilmesi ve izin verilen aralık, TS500'de donatı gerilmesi ve çatlak genişliği.
- **Dağıtma (TS500):** asal donatıya dik, menfez boyunca konan donatı.

## Kesme

Her üyede en elverişsiz kesit gösterilir. Kritik kesit bağlantı yüzünden etkili derinlik d kadar içeridedir. V<sub>u</sub>/V<sub>r</sub> oranı 1'den büyükse kesit uygun değildir. Kalınlığı artırmak gerekir, çünkü döşeme ve duvarlarda etriye kullanılmaz.

## Yükler

Hesapta kullanılan yüklerin değerleri ve bağıntıları listelenir: zati ağırlık, düşey dolgu (EV), yanal toprak itkisi (EH), hareketli yük sürşarjı (LS), kaplama (ES), su (WA) ve deprem durumunda deprem yükleri.
