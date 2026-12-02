---
# Bu dosya scripts/kilavuz-aktar.mjs ile Yatay Sondaj yardımından üretilir. Elle değiştirmeyin.
title: "Program ne yapar"
order: 0
kimlik: "genel"
kaynak: "YataySondaj-Yardim.html#genel"
---
<p>
  Program, yol ve demiryolu altından yatay sondajla (itme yöntemiyle) geçirilen çelik kılavuz borunun
  statik hesabını yapar. Boru kesiti düzlemde bir halka çerçeve olarak modellenir; zemin, trafik, boru
  ağırlığı ve isteğe bağlı yeraltı suyu yükleri altında çözülür. Sonuçlar gerilme, deformasyon, burkulma,
  itme ve izolatör tahkikleriyle değerlendirilir.
</p>
<p>İki hesap yöntemi vardır:</p>
<ul>
  <li><b>DSİ HY-01 R02 (2023)</b>: Yatay Sondaj Projeleri Örnek Hesap Yönergesi. Yeni projeler bu yöntemle başlar.</li>
  <li><b>Eski yönerge (SAP2000 eklentisi)</b>: Eski SAP2000 v15 eklentisinin yöntemi. Eski projeleri yeniden
    üretmek için korunmuştur, ileride kaldırılacaktır.</li>
</ul>
<p>
  Hesap, girdiler değiştikçe kendiliğinden yenilenir; "Hesapla" düğmesi yoktur. Her iki yöntemin sonuçları
  SAP2000 v15 ile karşılaştırılarak doğrulanmıştır.
</p>
