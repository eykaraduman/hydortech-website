---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Düzeltilmiş presiyometre eğrisi"
order: 13
kimlik: "kalibrasyon.duzeltilmis-egri"
kaynak: "13-duzeltilmis-egri.md"
---
## Ne işe yarar

Deney formundaki okumalara düzeltmeler uygulanır, düzeltilmiş eğriden EM ve PL
bulunur. Sonuçlar kuyunun deney sonuçlarına aktarılır, taşıma gücü ile oturma
hesabı onları kullanır.

## Deney kaydı

Kuyu, ekranın üstündeki kuyu şeridinden seçilir. Solda kuyunun deneyleri
listelenir. **Deney ekle** boş bir form açar, **Föy aktar...** föy dosyasındaki
deneyleri kuyulara ekler ([Deney föyü içe aktarma](/yazilim/presiyometre/kilavuz/kalibrasyon-foy-aktarimi/)),
**Sil** seçili deneyi siler.

| Alan | Açıklama |
|---|---|
| Ad | Deneyin adı, föyde ve raporda görünür |
| Deney derinliği (m) | Sonda ortasının kuyu ağzından derinliği |
| Kalibrasyon | Deneyin düzeltmelerini veren kalibrasyon kaydı |
| Tarih | Deney günü, kalibrasyon tarihiyle karşılaştırılır |
| Manometre yüksekliği (m) | Manometrenin yerden yüksekliği hm |
| Hidrostatik yük | H'nin nasıl alınacağı, aşağıda |
| Sonda çapı (mm), presiyometre türü | Föyde ve raporda yazar |
| Doğrusal kısım, kaynağı | P0 ve Pf'nin nasıl bulunacağı, aşağıda |
| Limit basınç uzatması | PL'nin uzatma yöntemi, aşağıda |
| Poisson oranı | EM bağıntısındaki ν, öntanımlı 0.33 |
| Notlar | Deneyle ilgili açıklama |

## Deney formu

Her kademede hacim ölçer basıncı (kg/cm²) ile 15, 30 ve 60. saniye hacimleri
(cm³) girilir. Eğri 60. saniye okumasından çizilir. 30. saniye girilirse akma
(V60 − V30) çizelgede görünür. Bir deneyde en az 10 kademe olmalıdır (kitap madde
3.1).

### Okumaları dosyadan aktarma

Formun altındaki **Dosyadan aktar...** düğmesi okumaları Excel (xlsx), CSV,
Word (docx) ya da PDF dosyasından okur. Okunan kademeler formdaki okumaların
yerine yazılır. Deneyin adı, derinliği, kalibrasyonu ve seçenekleri değişmez.
Okunamazsa form değişmez, hata düğmenin altında yazar.

- Çizelgede en az basınç ile 60. saniye hacim sütunu olmalı. 15 ve 30. saniye
  sütunları varsa onlar da okunur.
- Sütunlar föy aktarımındaki gibi başlıktan tanınır: "Basınç", "15 sn",
  "30 sn", "60 sn", "Kademe" gibi. Başlık yoksa sütunlar sayısına göre okunur:
  iki sütun basınç ve 60 sn, üç sütun basınç, 30 sn ve 60 sn, dört sütun
  basınç, 15 sn, 30 sn ve 60 sn.
- Tam bir deney föyü de verilebilir. Föyde birden çok deney varsa derinliği bu
  deneyin derinliğini tutan deney alınır, tutan yoksa ilki. Bütün deneyleri
  kuyulara eklemek için **Föy aktar...** kullanılır.
- Föyün ham okumaları kendi düzeltilmiş sütunlarını tutmuyorsa okumalar
  düzeltilmiş sütunlardan yeniden kurulur ("Föy: okumalar yeniden kuruldu").

| Uyarı | Anlamı |
|---|---|
| Veri aktarımı: dosyada birden çok deney | Dosyada birden çok deney var, hangisinin alındığı iletide yazar. |

## Düzeltilmiş çizelge

Sütunlar kitabın Çizelge 3.4 düzenindedir:

| Sütun | İçerik |
|---|---|
| (2) | Hacim ölçer basıncı |
| (3) | Hacim ölçer okuması |
| (4) | (2) + hidrostatik basınç |
| (5) | Hacim düzeltmesi, ham basınçla |
| (6) | (3) − (5), düzeltilmiş hacim |
| (7) | Membran düzeltmesi |
| (8) | (4) − (7), düzeltilmiş basınç |

Kitap hacim düzeltmesini ham basınçla okur. TS EN ISO 22476-4 D.1.5 düzeltilmiş
basıncı kullanır, fark düzeltmenin kendisi kadar küçüktür.

## Hidrostatik basınç

Manometre yer yüzeyindeki kontrol ünitesinde, sonda kuyunun içindedir. Aradaki
hortum suyla doludur. Sondanın ölçüm hücresindeki su, bu su sütununun ağırlığı
kadar manometrenin gösterdiğinden büyük basınç altındadır. Fark hidrostatik
basınçtır, her metre su sütunu için 0.1 kg/cm²'dir:

    Ph = 0.1 · H        (kg/cm², H metre)

H, manometre ile ölçüm hücresinin ortası arasındaki düşey uzaklıktır.
Manometre yerden hm yüksekte, sonda z derinliğindeyse H = hm + z olur.

![Deney düzeneği ve su sütunu](gorseller/hidrostatik-duzenek.png)

*Ménard sondası üç hücrelidir: ortadaki ölçüm hücresi suyla, alttaki ve üstteki
koruyucu hücreler gazla basınçlandırılır. Hacim ölçüm hücresinden okunur.*

Hidrostatik basınç düzeltilmiş basıncın üç teriminden biridir (TS EN ISO
22476-4 D.1.5):

    p = pr + Ph − pe        (okunan + hidrostatik − membran düzeltmesi)

Düzeltilmiş çizelgenin (4) sütunu hidrostatikli basınçtır: (2) + Ph.

### Seçenekler

Deney formundaki **Hidrostatik yük** seçeneği H'nin nasıl alınacağını belirler:

| Seçenek | H | Ne zaman |
|---|---|---|
| Manometre yüksekliği + derinlik (öntanımlı) | hm + z | Basınç yer yüzeyindeki manometrede okunuyorsa |
| Yalnız manometre yüksekliği | hm | Türkçe kaynakların çizelgeleriyle ya da bu kabulle hazırlanmış föylerle karşılaştırırken |
| Eklenmez | 0 | Basınç doğrudan sonda kotunda ölçülüyorsa ya da okumalar cihazda düzeltilmişse |

Seçim deney başınadır. Ekranın altında deneyin hidrostatik basıncı ve
diferansiyel ayarı yazar. Kitap örnekleri kaynakla aynı sonucu versin diye
yalnız manometre yüksekliğiyle yüklenir. Föy aktarımında föyün kabulü (4) ile
(2) sütunlarının farkından çıkarılır.

### Kaynaklardaki kabuller

| Kaynak | Kabul |
|---|---|
| ASTM D4719-20, madde 7.5 ve 10.1 | H manometre merkezi ile sonda merkezi arası, derinlik dahil. Düzeltilmiş basınç P = PR + Pδ − Pc. Basınç sondada ölçülüyorsa eklenmez. |
| TS EN ISO 22476-4, D.1.2 ve D.1.5 | ph = γi · (zp − zs), sonda ile ölçüm noktası arasındaki kot farkı, derinlik dahil. Basıncın sonda kotunda ölçüldüğü Tip B ve Tip C cihazlarda eklenmez. |
| Clarke 1995, s. 122-123 | Kontrol ünitesi ile prob merkezi arasındaki yükseklik, deney boyunca sabit, derinlik dahil. |
| Kayabaşı vd. 2016, bağıntı 2.1 | Bağıntı derinliği içerir. Kitabın çizelgeleri ise (Çizelge 3.4, 7.20 m; ÖRNEK-2, 5.70 m) yalnız manometre yüksekliğini almıştır: 0.70 m için 0.07 kg/cm². |
| Yıldız vd. 2022, s. 104 ve 108 | Yalnız cihaz yüksekliği. 7.50-9.00 m deneyinde bile hidrostatik basınç 0.06 kg/cm² (hm = 0.60 m). |
| TMMOB JMO 2020, s. 32 | Derinlik farkı diferansiyel ayarla giderilir, cihazın yerden yüksekliği eklenir: 0.60 m için 0.06 bar. |

Standartlar ve uluslararası kaynaklar derinliği katar, Türkçe kaynakların
uygulaması katmaz.

**Diferansiyel ayar** koruyucu hücrelerdeki gazın basıncını ölçüm hücresindeki
suyun basıncına göre ayarlar ([GA diferansiyel ayarı](#ga-diferansiyel-ayari)).
Türkçe kaynaklar derinlik farkının bu ayarla giderildiğini söyler. Ayar ise
ölçüm hücresinin manometrede okunan basıncını değiştirmez: manometre ile sonda
arasındaki fark su sütununun kendisidir ve derinliği içerir. Program bu yüzden
öntanımlı olarak derinliği katar.

### Seçimin sonuçları

Derinlik katılmazsa her kademenin düzeltilmiş basıncı aynı miktarda,
0.1 · z kg/cm² küçük çıkar: 5 m'de 0.5, 10 m'de 1, 20 m'de 2 kg/cm². Eğri
basınç ekseninde olduğu gibi sola kayar, biçimi değişmez.

![İki kabulle düzeltilmiş eğri](gorseller/hidrostatik-egri.png)

| Değer | Derinlik katılmazsa |
|---|---|
| P0, Pf | 0.1 · z kadar küçük |
| PL | 0.1 · z kadar küçük. PL hacimle (Vc + 2·V0) belirlenir, hacimler değişmez. |
| PL* = PL − P0 | **Değişmez**, iki basınç aynı miktarda kayar. |
| EM | **Değişmez**, ΔP/ΔV'ye bağlıdır. |
| EM/PL | Büyür, PL küçüldüğü için. |
| Doğrusal kısım, akma, uzatma | Değişmez, hacimlerden ve basınç farklarından bulunur. |

Programın kendi hesabı, Yıldız vd. 2022'nin iki deneyi (hm = 0.60 m):

| Deney | Seçenek | Ph | P0 | Pf | PL | PL* | EM |
|---|---|---|---|---|---|---|---|
| 2.00 m | hm + z | 0.26 | 1.06 | 9.36 | 21.09 | 20.03 | 308.0 |
| 2.00 m | yalnız hm | 0.06 | 0.86 | 9.16 | 20.89 | 20.03 | 308.0 |
| 2.00 m | eklenmez | 0 | 0.80 | 9.10 | 20.83 | 20.03 | 308.0 |
| 8.25 m | hm + z | 0.89 | 3.38 | 8.20 | 29.09 | 25.71 | 244.3 |
| 8.25 m | yalnız hm | 0.06 | 2.55 | 7.37 | 28.26 | 25.71 | 244.3 |
| 8.25 m | eklenmez | 0 | 2.49 | 7.31 | 28.20 | 25.71 | 244.3 |

Basınçlar ve EM kg/cm².

Fark derinlikle doğrusal büyür. 8.25 m deneyinin okumaları farklı derinliklerde
değerlendirildiğinde:

| Derinlik z (m) | P0 (hm + z) | P0 (hm) | Fark | Farkın P0'a oranı |
|---|---|---|---|---|
| 2 | 2.75 | 2.55 | 0.20 | %7 |
| 5 | 3.05 | 2.55 | 0.50 | %16 |
| 10 | 3.55 | 2.55 | 1.00 | %28 |
| 20 | 4.55 | 2.55 | 2.00 | %44 |
| 30 | 5.55 | 2.55 | 3.00 | %54 |

![Farkın derinlikle büyümesi](gorseller/hidrostatik-derinlik.png)

Bu yüzden **taşıma gücü ve oturma seçimden etkilenmez**: ikisi de PL* ve EM
kullanır. Etkilenenler basıncın kendisini kullanan yorumlardır:

- **P0 yerindeki yatay gerilmenin kestirimidir.** Derinlik katılmazsa P0
  küçük çıkar, yatay gerilme katsayısı K0 olduğundan küçük yorumlanır.
- **Pf önkonsolidasyon basıncının kestirimidir** (Korelasyonlar ekranındaki
  Pc ≈ Pf). Derinlik katılmazsa Pc küçük, zemin olduğundan az aşırı
  konsolide görünür.
- **Limit basınç PL'yi kullanan korelasyonlar** (SPT bağıntıları) farklı
  sonuç verir.
- **TS EN ISO 22476-4'ün net limit basıncı** P0'ı eğriden değil, yerindeki
  yatay gerilmenin hesabından alır. Bu tanımla PL* doğrudan 0.1 · z kadar
  küçülür. Program PL* = PL − P0 kullanır, eğriden okunan P0 ile.

Sığ deneylerde fark küçüktür (2 m'de 0.2 kg/cm²). Derin deneylerde ve P0, Pf
ile yorum yapılacaksa derinliği katın. Türkçe kaynakların örnekleriyle ya da bu
kabulle hazırlanmış föylerle karşılaştırırken yalnız manometre yüksekliğini
seçin. Raporda hangi kabulün kullanıldığını belirtin.

## Belirlenen değerler

- **P0, V0.** Sondanın kuyu çeperine yapıştığı, doğrusal kısmın başladığı kademe.
- **Pf, Vf.** Doğrusal kısmın bittiği, akmanın başladığı kademe.
- **EM** = 2(1 + ν)(Vc + Vm)ΔP/ΔV, Vm = (V0 + Vf)/2, ν öntanımlı 0.33
  (kitap madde 4.2).
- **PL.** Hacmin Vc + 2·V0 olduğu basınç (kitap madde 4.1, TS EN ISO 22476-4 D.4.1).
- **PL − P0.** Net limit basınç (kitap bağıntı 4.2). Sonuçlara bu değer aktarılır.

**Doğrusal kısım** "Otomatik bul" işaretliyse bulunur. İki kaynaktan biri seçilir:

- *Hacim eğiminden.* Ardışık kademeler arasındaki dV/dp eğiminin en küçük olduğu
  aralıktan başlanır, eğim bunun iki katını geçmedikçe iki yana genişletilir.
  ÖRNEK-2'de kitabın seçtiği 5. ve 10. kademeler bulunur.
- *Akma eğrisinden.* Kademelerin V60 − V30 akması en küçük kalan bitişik aralığı
  alınır (TS EN ISO 22476-4 D.3, ASTM D4719-20 madde 10.4, Clarke 1995 s. 180,
  Yıldız vd. 2022 s. 102). 30. saniye okuması girilmemişse hacim eğimi kullanılır.

Otomatik bulmada programın seçtiği kademeler "P0 ve Pf kademesi" alanında
gösterilir. İşaret kaldırılırsa kademeler elle seçilir, seçim programın
bulduğu kademelerle başlar. Kademelerin altında değerlendirmenin P0 ve Pf
basıncı iki ondalıkla yazar.

**PL uzatması.** Hacim Vc + 2·V0 değerini geçtiyse PL ara değerle okunur. Geçmediyse
seçilen yöntemle uzatılır:

| Yöntem | Kaynak | Kullanılan okuma |
|---|---|---|
| Ters hacim 1/V | TS EN ISO 22476-4 D.4.3.2, öntanımlı | Son üç |
| Log-log | Jézéquel vd. 1974, kitap 4.1.1 | Son beş |
| Göreceli hacim | Centre d'Études Ménard 1971, kitap 4.1.4 | Son üç |
| Eğri uzatma | Baguelin vd. 1978, kitap 4.1.2 | Son iki |

Uzatma yalnız Pf ötesinde en az iki okuma varsa yapılır. Yoksa PL, son basınçtan
büyük diye bildirilir ve sonuçlara aktarılmaz (TS EN ISO 22476-4 D.4.3.1).
Kitap ÖRNEK-5: böyle bir deneyde PL, EM/PL oranıyla kabaca tahmin edilebilir ama
tasarımda kullanılmaz.

Kitabın PL değerleri grafikten okunmuştur. ÖRNEK-2'de kitap 20.00, ters hacim
yöntemi 19.97 verir. ÖRNEK-4'te sayısal yöntemler kitabın okumalarından en çok
yüzde 12 ayrılır.

## Grafik

Yatay eksen basınç, düşey eksen hacimdir. Ham ve düzeltilmiş eğri, doğrusal kısım,
P0, Pf ve PL doğruları ile Vc + 2·V0 hacmi çizilir. Uzatılan PL kesik çizgiyle
gösterilir.

## Sonuçlara aktar

**Deney sonuçlarına aktar** PL − P0 ve EM değerlerini kuyunun deney sonuçları
çizelgesine yazar. Aynı derinlikte satır varsa güncellenir, yoksa derinlik
sırasına eklenir.

**Bütün kuyuların deneylerini aktar** aynı işi projedeki bütün deneyler için
bir kerede yapar. Her deney kendi kuyusunun deney sonuçlarına yazılır. Önce
kaç kuyuda kaç deney aktarılacağı sorulur. Aynı derinlikteki satırların
değerleri değişir, deneyi olmayan derinliklerdeki satırlar (elle girilmiş ya
da dosyadan aktarılmış) kalır. Kalibrasyonu bulunmayan ya da
değerlendirilemeyen deney atlanır, nedeni düğmenin altında yazar. İşlem
**Düzen > Geri al** (Ctrl+Z) ile geri alınır.

## GA diferansiyel ayarı

Ekran deney derinliği için bağıntı 2.2'yi gösterir: (deney zonu ortası − 10) / 10
bar. 10 m'de 0, yer yüzeyinde -1 bar (kitap Çizelge 2.1).

## Deney föyü

**Deney föyü** sekmesi seçili deneyi deney föyü düzeninde gösterir:
künye, (1)–(8) sütunlu çizelge, düzeltilmiş eğri ile basınç kalibrasyonu,
belirlenen değerler, teknisyen ve kontrol. Doğrusal kısımdaki kademeler
vurguludur. Föyde değişiklik yapılmaz, okumalar Deney eğrisi sekmesinde,
teknisyen ve kontrol Veri girişinde kuyunun deney logu bilgilerinde değiştirilir.

## Rapor

Rapor bölümünde **Presiyometre deney raporu** seçilirse ayrı bir rapor üretilir.
Taşıma gücü ve oturma sonuç raporundan bağımsızdır. Rapor deneylerin özet
çizelgesiyle başlar. Her kuyu için deneylerin kullandığı kalibrasyonlar gelir.
Sonra her deney için bir sayfalık föy basılır (kitap madde 3.3).

## Uyarılar

| Uyarı | Anlamı |
|---|---|
| Deney değerlendirmesi: limit basınç uzatılarak bulundu | PL uzatılarak bulundu. |
| Deney değerlendirmesi: limit basınç bulunamadı | Pf ötesinde iki okuma yok, PL bulunamadı. |
| Deney değerlendirmesi: uzatılan limit basınç güvenilir değil | Uzatılan PL son okumanın iki katından büyük, güvenilir değil. |
| Deney değerlendirmesi: limit basınç uzatılamadı | Son okumalar limit basınca doğru eğilim göstermiyor. |
| Deney değerlendirmesi: modül ile limit basınç oranı olağan aralık dışında | EM/PL oranı 4 ile 40 dışında (kitap Çizelge 4.1). |
| Deney değerlendirmesi: doğrusal kısım geçersiz | Doğrusal kısmın sonu başından büyük değil. |
| Deney değerlendirmesi: kademe basınçları artan sırada değil | Kademe basınçları artan sırada değil. |
| Deney değerlendirmesi: kademe sayısı az | 10 kademeden az okuma var. |
| Deney değerlendirmesi: akma için 30. saniye okuması yok | Akma eğrisi seçildi ama 30. saniye okuması yok, hacim eğimi kullanıldı. |
| Deney değerlendirmesi: membran düzeltmesi büyük | Membran düzeltmesi limit basıncın yarısından büyük (ASTM D4719-20 madde 7.2.2). |
| Kalibrasyon: hacim düzeltmesi büyük | Hacim düzeltmesi 100 kPa başına sonda hacminin yüzde yarımından büyük (madde 7.3.2). |
| Kalibrasyon: hacim düzeltmesi ihmal edilebilir | Hacim düzeltmesi binde birin altında, zeminlerde ihmal edilebilir (madde 7.3.2). |
