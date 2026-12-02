---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Hacim kalibrasyonu"
order: 11
kimlik: "kalibrasyon.hacim-kaybi"
kaynak: "11-hacim-kaybi-kalibrasyonu.md"
---
## Ne işe yarar

Basınç arttıkça sonda, hortum ve cihaz genleşir. Hacim ölçerde okunan hacmin bir
kısmı zemine ulaşmaz. Bu deney o kısmı ölçer.

## Nasıl yapılır

1. Sondayı kuyu çapındaki çelik kalibrasyon borusuna dik olarak yerleştirin.
2. İlk kademelerde 1 bar altında artırın, yapışma noktası belli olsun.
3. Sonra 25 barlık sondada 2.5 bar, 50 barlık sondada 5 bar kademelerle devam edin.
4. Her kademede okunan hacmi çizelgeye girin.

Kaynak: Kayabaşı vd. 2016 madde 2.3.

## Alanlar

| Alan | Birim | Açıklama |
|---|---|---|
| Basınç | kg/cm² | Hacim ölçer basıncı |
| Hacim | cm³ | Okunan hacim |
| Sonda boş hacmi Vc | cm³ | Sondanın başlangıç hacmi, kitap örneğinde 535 |
| Temas hacmi Vt | cm³ | Sondanın boruya yapıştığı hacim |

## Yazılım ne hesaplar

Hacim düzeltmesi kalibrasyon hacmi ile temas hacminin farkıdır:

    Ve(p) = Vkal(p) − Vt,  temastan önce 0

Deneyde düzeltme ham basınçla, çizelge satırları arasında doğrusal okunur. Son
satırın ötesinde son aralığın eğimiyle uzatılır.

**Temas hacmi** "Otomatik bul" işaretliyse eğriden bulunur: iki parçalı doğru
uyumunun kırıldığı kademe dirsekte kaldığı için atlanır, sonraki kademelere
uydurulan doğrunun sıfır basınçtaki değeri Vt olur. Kitabın ÖRNEK-1'inde yapışma
noktası grafikten 145 cm³ okunmuştur, yazılım 144.9 bulur. İşaret kaldırılırsa Vt
elle girilir.

**Çizelgeden (elle)** seçilirse hacim düzeltmesi doğrudan girilir. Kalibrasyonu
elde olmayan eski çizelgeler için kullanılır. "Çizelgeye kopyala" hesaplanan
düzeltmeyi düzenlenecek çizelgeye aktarır.

## Uyarılar

| Uyarı | Anlamı |
|---|---|
| Kalibrasyon: hacim kalibrasyonunda azalan kademe var | Basınç artarken hacmin azaldığı kademe var. |
| Kalibrasyon: temastan sonra kademe az | Temastan sonra üç kademeden az okuma var. |
