---
# Bu dosya scripts/kilavuz-aktar.mjs ile Yatay Sondaj yardımından üretilir. Elle değiştirmeyin.
title: "Hesap yöntemleri"
order: 10
kimlik: "yontem"
kaynak: "YataySondaj-Yardim.html#yontem"
---
### DSİ HY-01 R02 (2023)

<ul>
  <li>Boru, rijit mesnet olmadan, zeminle çevrili bir halka olarak modellenir. Zemin, yalnız basınçta çalışan radyal
    yaylarla temsil edilir; çekmeye düşen yaylar hesaptan çıkar.</li>
  <li>Bütün yükler tek bir doğrusal olmayan statik durumda (<code>insaat</code>) birlikte çözülür.</li>
  <li>Düşey zemin yükü Terzaghi kemerlenmesiyle hesaplanır. Örtü yüksekliği gevşeyen zemin genişliğinden küçükse
    (sığ tünel) zeminin tam ağırlığı alınır.</li>
  <li>Trafik yükü karayolu (H30-S24), demiryolu (Cooper E80) ya da elle girilen değer olabilir.</li>
  <li>Yeraltı suyu isteğe bağlıdır ve yönergenin 6. kabulünün dışındadır: Seçilirse su altında zemin batık alınır,
    su basıncı boruya ayrıca etkir ve yüzme tahkiki yapılır.</li>
</ul>

### Eski yönerge (SAP2000 eklentisi)

<ul>
  <li>Halka sabit mesnetlerle tutulur (<i>Restraints1</i> ya da <i>Restraints2</i>), dolgu yükü Marston yöntemiyle
    hesaplanır ve analiz doğrusaldır.</li>
  <li>Excel raporu yalnız bu yöntemde vardır; şablon bu yöntemin hesabına göre hazırlanmıştır.</li>
</ul>
