---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Referans çizelgeleri ve abaklar"
order: 25
kimlik: "referans.cizelgeler"
kaynak: "25-referanslar.md"
---
## Ne işe yarar

Taşıma gücü ve oturma hesabı birkaç çizelge ile abaktan değer okur. Bu
sayfalar o değerleri, hesabın yöntemini ve kaynaklarını gösterir. Amaç hesabın
nereden beslendiğini görünür kılmaktır. Değerler elle girilmez.

## Sayfalar

| Sayfa | İçerik | Nerede kullanılır |
|---|---|---|
| Yöntem ve kaynaklar | Hesabın adımları, kaynakça | Bütün hesap |
| k: Baguelin abağı | Basınç eğrileri, dört zemin sınıfı | Emniyetli taşıma gücü |
| Şekil faktörleri λc ve λd | L/B'ye göre λc ve λd | Oturma bağıntısının iki terimi |
| Reolojik katsayı α | Zemin türlerine göre α, kaya için ayrı çizelge | Oturma bağıntısı |
| Oturma artış oranı | Df/B'ye göre artış | Df/B < 1 olan sığ temeller |

Bağıntıların tamamı Formüller sayfasındadır.

## Değerler nereden gelir

Çizelgeler ve abak eğrileri hesabın kendi işlevlerinden örneklenir. Ayrı bir
kopya tutulmaz, bu yüzden yardımda görünen değer ile hesabın uyguladığı değer
ayrışamaz. Yardım sayfaları program sürümü değişince yeniden üretilir.

## Çizelgelerin düzeni

- Şekil faktörlerinde üst satır L/B oranıdır, L/B = 1 sütunu daire ve kare
  olarak ikiye ayrılır. Satırlar λd ve λc'dir. Ara değer komşu çizelge
  noktaları arasında doğrusal bulunur, L/B 20'nin üstünde son değer kullanılır.
- Reolojik katsayıda her zemin türü için Em/PL* aralığı ile α yan yana durur.
  Oran tam eşiğe eşitse alttaki α kullanılır. Kayada α ayrışma derecesine
  bağlıdır.
- k abağında her eğri bir net limit basınçtır, apsis gömülmenin temel
  genişliğine oranı D/B'dir. Eğriler arasındaki basınçlarda k doğrusal bulunur.

## Rapora ekleme

Rapor bölümündeki **Referans çizelgeleri ve abaklar** seçeneği işaretliyse aynı
içerik raporun sonuna Referanslar başlığı altında girer. k bölümü k abağını
taşıma gücünde seçilen zemin sınıfı için taşır. Yöntem ve
kaynakların arkasına bu raporda seçilen hesap seçenekleri eklenir.
