---
# Bu dosya scripts/kilavuz-aktar.mjs ile Yatay Sondaj yardımından üretilir. Elle değiştirmeyin.
title: "SAP2000'e aktarma"
order: 22
kimlik: "sap"
kaynak: "YataySondaj-Yardim.html#sap"
---
### SAP2000 metin modeli (.$2k)

<p>
  <b>SAP2000 › SAP2000 metin modeli kaydet</b> (<kbd>Ctrl</kbd>+<kbd>M</kbd>) hesap modelini SAP2000'in metin biçiminde yazar.
  Bu komut için bilgisayarda SAP2000 bulunması gerekmez. Dosyayı SAP2000 v15 ve sonraki sürümlerde
  <b>File › Import › SAP2000 .s2k Text File</b> ile açın.
</p>
<p>
  Birimler Tonf, m, °C'dir. Düğümler, çubuklar, yaylar, yük desenleri, doğrusal olmayan <code>insaat</code> durumu ve kombinasyon
  programdaki hesapla aynıdır.
</p>

### SAP2000 v15'te oluştur, çöz ve aç

<p>
  Bu komut, SAP2000 v15 bilgisayarda kuruluysa modeli SAP2000'de doğrudan kurar, çözer, <code>.sdb</code> dosyası olarak kaydeder
  ve SAP2000'i açık bırakır. Böylece sonuçları SAP2000'de inceleyebilirsiniz. SAP2000 v15 bulunamazsa program nedenini
  bildirir; o durumda metin modelini kullanın.
</p>
