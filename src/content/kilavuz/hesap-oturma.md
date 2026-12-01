---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Oturma hesabı"
order: 31
kimlik: "hesap.oturma"
kaynak: "31-oturma.md"
---
## Ne işe yarar

Seçili kuyunun temeli için proje yükü altında oturmayı ve oturma sınırını
aşmayan servis basıncını hesaplar.

## Alanlar

| Alan | Anlamı |
|---|---|
| Proje yükü (kg/cm²) | Temelin zemine aktardığı basınç. Veri girişindeki çizelgede girilir, burada yalnız gösterilir |
| Zemin türü | Reolojik katsayı α'nın okunduğu zemin türü. Veri girişindeki çizelgede seçilir, burada yalnız gösterilir |
| Ed seçimi | Deviatorik modülün hangi bağıntıyla bulunacağı |
| Artış oranı | Sığ temel artışının toplam oturmaya mı, yalnız deviatorik terime mi uygulanacağı |
| Oturma sınırı (cm) | Servis basıncının bulunduğu izin verilen oturma. Veri girişinin Genel bölümünde girilir, bütün temeller için tektir |

Bu girdiler kuyu şeridinde seçili temel derinliğine aittir, her temel için ayrı
seçilir ([Temel başına girdiler](/yazilim/presiyometre/kilavuz/hesap-tasima-gucu/#temel-basina-girdiler)).
Zemin yapısı (homojen ya da heterojen) ve elle oturma artış oranı kuyu
düzeyindedir, Veri girişi bölümünde girilir. Reolojik katsayı α ekranda
hesaplanmış olarak görünür, elle değiştirilmez.

Hesap kuralları bölümünde Ed seçiminin ve artış oranı uygulamasının
bağıntısı seçimin altında görünür, seçim değişince güncellenir. "3.2
katsayılı bağıntı" seçiminde beş dilim dolu olsa da 3.2 katsayılı biçim,
"en derin zona kadar" seçiminde dolu dilim sayısına göre 3.2, 3.6 ya da 4
katsayılı biçim kullanılır. Homojen kuyuda Ec = Ed = Em bağıntısı görünür.

## Ekran

- **Dilim çizelgesi:** temel tabanından aşağı R, 2R, 3-5R, 6-8R ve 9-16R
  dilimleri, her dilimin aralığı, harmonik modülü ve deney sayısı.
- **Hesap değerleri:** hacimsel modül Ec, deviatorik modül Ed, şekil
  faktörleri λd ve λc, Em/PL* oranı, artış oranı.
- **Sonuçlar:** birim oturma (kg/cm² başına cm), proje yükü altında oturma,
  titreşimli oturma ve kullanılan Ed bağıntısı.
- **Servis tasarımı:** oturma sınırına ulaştıran basınç, servis basıncı ve
  onu belirleyen ölçüt (taşıma gücü ya da oturma).

Kuyu ve temel derinliği ekranın üstündeki kuyu şeridinden seçilir.

## El çözümü

Ekran başlığının yanındaki **El çözümü** düğmesi seçili kuyu ve temel
derinliğinin oturma hesabını adım adım gösterir: dilim sınırları ve her
dilime giren deneyler (sınırdaki deney iki dilime girer), harmonik
ortalamalar, Ec ve Ed nin hangi bağıntıyla bulunduğu, Ed/PLe* oranı ile
reolojik katsayı çizelgesinden α, şekil faktörü çizelgesinden λc ve λd
(L/B ara değeriyle), iki terim, artış oranı, titreşimli durum ve oturma
sınırına göre servis basıncı. Okunan katsayılar grafikte ve çizelgede de
gösterilir: şekil faktörü grafiğinde λd ve λc, reolojik katsayı grafiğinde α
(zeminlerde), artış oranı grafiğinde oran kırmızı noktadır. Şekil faktörü
çizelgesinde kullanılan sütunlar, reolojik katsayı çizelgesinde okunan aralık,
artış oranı çizelgesinde Df/B nin düştüğü satırlar vurguludur. Pencere ve kaydetme
[Taşıma gücü](/yazilim/presiyometre/kilavuz/hesap-tasima-gucu/#el-cozumu) sayfasında anlatılmıştır.

## Yazılım ne hesaplar

- Temel altı R = B/2 kalınlığında dilimlere ayrılır, her dilimde modüllerin
  harmonik ortalaması alınır. Ec ve Ed bunlardan bulunur. Homojen zeminde taban
  ile 16R altı arasındaki modüllerin harmonik ortalaması kullanılır.
- λc ve λd temel şeklinden, α zemin türü ile Em/PL* oranından okunur. Değerler:
  Şekil faktörleri,
  Reolojik katsayı,
  Oturma artış oranı.
- Titreşimli oturmada Ec ve Ed 0.7 ile çarpılır.
- Df/B < 1 olan sığ temelde oturma artış oranı kadar artırılır. **Artış oranı**
  seçeneği artışın toplam oturmaya mı, yalnız deviatorik terime mi
  uygulanacağını belirler.
- Oturma basınçla doğrusal olduğu için oturma sınırına ulaştıran basınç doğrudan
  bulunur. Taşıma gücünden küçükse servis basıncı odur.

Bağıntılar Formüller sayfasındadır.

## Uyarılar

| Uyarı | Anlamı |
|---|---|
| Oturma: deviatorik modül 3.2 katsayılı bağıntıdan | Ed seçimi gereği beş dilim dolu olduğu hâlde üç terimli bağıntı kullanıldı, oturma güvenli tarafta büyük çıkar. |
| Oturma: temel genişliği referans genişlikten küçük | Bağıntı B ≥ 0.6 m varsayar. |
