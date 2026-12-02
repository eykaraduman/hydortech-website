---
# Bu dosya scripts/kilavuz-aktar.mjs ile Kutu Menfez Statik yardımından üretilir. Elle değiştirmeyin.
title: "SAP2000'e aktarma"
order: 5
kimlik: "sap2000e-aktarma"
kaynak: "yardim.md # SAP2000'e aktarma"
---
## Metin modeli (.\$2k)

**.\$2k** düğmesi (Ctrl+M) modeli SAP2000 metin dosyası olarak kaydeder. SAP2000 gerekmez. Dosya SAP2000 v15 ve sonraki sürümlerde File → Import → SAP2000 .s2k Text File ile açılır. Birimler Tonf, m, C'dir.

Modelde elemanlar, zemin yayları, yük desenleri, hareketli yük (araç, şerit ve Moving Load durumu), deprem durumları ve AASHTO ile TS500 kombinasyonları programdaki hesapla aynıdır. SAP2000'in sonuçları programın sonuçlarıyla aynı çıkmalıdır.

## SAP2000 v15'te aç ve çöz

**SAP2000'de çöz** düğmesi modeli SAP2000 v15'te kurar, çözer ve seçilen yere .sdb olarak kaydeder. SAP2000 açık kalır. Bunun için bilgisayarda SAP2000 v15 kurulu olmalıdır. Başka bir sürüm kullanıyorsanız metin modelini kaydedip SAP2000'de içe aktarın.
