---
title: "Presiyometre deneyinde hidrostatik yük: derinliği katmalı mı?"
summary: "Manometre ile sonda arasındaki su sütunu, deneyin basınç düzeltmesine nasıl girmeli? Standartlar deney derinliğini katar, Türkçe kaynakların uygulaması katmaz. İki kabulün P0, Pf ve PL'yi nasıl kaydırdığını, net limit basınç ile presiyometre modülünü ise neden değiştirmediğini kitap örnekleriyle gösteriyoruz."
date: 2026-12-02
tags: ["Presiyometre", "Arazi deneyleri", "TS EN ISO 22476-4", "ASTM D4719"]
product: presiyometre
draft: false
---

Ménard presiyometre deneyinde basınç yer yüzeyindeki manometrede okunur, sonda ise kuyunun içindedir. Aradaki hortum suyla doludur ve bu su sütunu, sondadaki basıncı manometrenin gösterdiğinden büyük yapar. Bu farkın hesaba nasıl katılacağı basit bir soru gibi görünür. Ancak standartlar ile Türkçe kaynakların uygulaması farklı yanıt verir ve aradaki fark 10 m derinlikte 1 kg/cm²'ye ulaşır.

Bu yazıda iki kabulü karşılaştırıyor, hangi büyüklüklerin etkilendiğini ve hangilerinin etkilenmediğini sayısal örneklerle gösteriyoruz.

> **Kısaca.** Kabul değişince $P_0$, $P_f$ ve $P_L$ aynı miktarda, $0{,}1\,z$ kg/cm² kadar kayar. Net limit basınç $P_L^*$ ve presiyometre modülü $E_M$ değişmez; bu yüzden taşıma gücü ve oturma hesabı da değişmez. Etkilenenler, basıncın kendisini kullanan yorumlardır: $P_0$'dan yatay gerilme, $P_f$'den önkonsolidasyon basıncı ve $P_L$ ile kurulan korelasyonlar.

## Su sütunu basıncı nereden gelir

Ménard sondası üç hücrelidir. Ortadaki ölçüm hücresi suyla doludur ve hacim okuması ondan yapılır. Alttaki ve üstteki koruyucu hücreler gazla basınçlandırılır, ölçüm hücresinin yalnız yanlara doğru şişmesini sağlar.

![Deney düzeneği ve su sütunu](./gorseller/hidrostatik-duzenek.png)

*Manometre yerden $h_m$ yüksekte, ölçüm hücresinin ortası $z$ derinliğindedir. Aradaki su sütununun yüksekliği $H = h_m + z$'dir.*

Manometrede okunan basınç zemine uygulanan basınç değildir. TS EN ISO 22476-4 (Ek D.1.5) düzeltilmiş basıncı şöyle tanımlar:

$$
p = p_r + p_h - p_e(V_r)
$$

Burada $p_r$ manometrede okunan basınç, $p_e(V_r)$ okunan hacimde basınç kalibrasyonundan alınan membran düzeltmesi, $p_h$ ise hidrostatik basınçtır. Suyun birim hacim ağırlığı 1 g/cm³ olduğundan 1 m su sütunu 0,1 kg/cm² basınç yapar:

$$
p_h = 0{,}1\,H \qquad (p_h \text{ kg/cm}^2,\; H \text{ m})
$$

Tartışma, $H$'nin ne alınacağı üzerinedir. Fiziksel olarak su sütunu manometreden ölçüm hücresinin ortasına kadar uzanır, yani $H = h_m + z$.

## Kaynaklar ne diyor

Su sütununun yüksekliği için kaynakların kabulleri:

- **ASTM D4719-20** (madde 7.5 ve 10.1): Manometre merkezi ile sonda merkezi arası, derinlik dahil. Basınç sondada ölçülüyorsa eklenmez.
- **TS EN ISO 22476-4** (D.1.2 ve D.1.5): $p_h = \gamma_i\,(z_p - z_s)$, yani ölçüm noktası ile sonda arasındaki kot farkı, derinlik dahil. Basıncın sonda kotunda ölçüldüğü Tip B ve Tip C cihazlarda eklenmez.
- **Clarke (1995)** (s. 122-123): Kontrol ünitesi ile sonda merkezi arasındaki yükseklik, derinlik dahil.
- **Kayabaşı, Cengiz, Yıldız (2016)** (bağıntı 2.1): Bağıntı derinliği içerir; ancak kitabın çizelgeleri yalnız manometre yüksekliğini almıştır (0,70 m için 0,07 kg/cm²).
- **Yıldız, Gürsoy, Kayabaşı (2022)** (s. 104 ve 108): Yalnız cihaz yüksekliği; 7,50-9,00 m'deki deneyde bile 0,06 kg/cm².
- **TMMOB JMO (2020)** (s. 32): Derinlik farkının diferansiyel ayarla giderildiği belirtilir, yalnız cihaz yüksekliği eklenir.

Standartlar ve uluslararası kaynaklar derinliği katar, Türkçe kaynakların uygulaması katmaz. Kayabaşı vd. (2016)'da bağıntı ile çizelgeler arasında da bir ayrılık vardır.

## Diferansiyel ayar farkı gidermez

Türkçe kaynakların gerekçesi diferansiyel ayardır. Koruyucu hücrelerdeki gazın basıncı, ölçüm hücresindeki suyun basıncına göre ayarlanır ve ayar deney derinliğine göre seçilir:

$$
GA = \frac{z - 10}{10} \quad \text{bar}
$$

Ayar 10 m'de sıfır, yer yüzeyinde −1 bar'dır. Buradan derinlik farkının bu ayarla giderildiği, hidrostatik düzeltmede yalnız cihaz yüksekliğinin ekleneceği sonucuna varılır.

Bizim değerlendirmemiz farklıdır. Diferansiyel ayar, koruyucu hücrelerin gaz basıncını ölçüm hücresine uydurur. Ölçüm hücresindeki suyun basıncını, yani manometrenin okuduğu basınç ile sondadaki basınç arasındaki farkı değiştirmez. O fark su sütununun kendisidir ve derinliği içerir.

## Eğri kayar, biçimi değişmez

İki kabul arasındaki fark yalnız deney derinliğine bağlıdır ve her basınç kademesinde aynıdır:

$$
c = p_h(h_m + z) - p_h(h_m) = 0{,}1\,z
$$

Hidrostatik basınç düzeltilmiş hacme girmez; hacim düzeltmesi ham basınçta, membran düzeltmesi ham hacimde okunur. Bu yüzden kabul değişince eğrinin bütün noktaları basınç ekseni boyunca aynı $c$ kadar kayar, hacimler değişmez.

![İki kabulle düzeltilmiş eğri](./gorseller/hidrostatik-egri.png)

*Aynı okumalar iki kabulle düzeltilmiştir (Yıldız vd. 2022, BT-AL 03 deneyi, z = 8,25 m). Eğri $0{,}1 \times 8{,}25 = 0{,}83$ kg/cm² kayar; $P_0$ ve $P_f$ aynı miktarda kayar.*

Bu kaymanın sonuçları doğrudan bağıntılardan okunur. Presiyometre modülü yalnız basınç artışını kullanır:

$$
E_M = 2\,(1 + \nu)\,(V_c + V_m)\,\frac{P_f - P_0}{V_f - V_0}
$$

$P_0$ ve $P_f$ aynı miktarda kaydığı için pay değişmez, hacimler de değişmez; $E_M$ aynı kalır. Limit basınç, hacmin $V_c + 2\,V_0$ olduğu noktada okunur. Hacim aynı olduğundan $P_L$ de $c$ kadar kayar ve net limit basınç değişmez:

$$
P_L^* = (P_L + c) - (P_0 + c) = P_L - P_0
$$

Üç kitap deneyinin programla yapılan değerlendirmesi bunu doğruluyor. Basınçlar ve $E_M$ kg/cm²:

| Deney | Kabul | $p_h$ | $P_0$ | $P_f$ | $P_L$ | $P_L^*$ | $E_M$ |
|---|---|---|---|---|---|---|---|
| DSK-1, 2,00 m | $h_m + z$ | 0,26 | 1,06 | 9,36 | 21,09 | **20,03** | **308,0** |
| DSK-1, 2,00 m | $h_m$ | 0,06 | 0,86 | 9,16 | 20,89 | **20,03** | **308,0** |
| DSK-1, 2,00 m | Eklenmez | 0 | 0,80 | 9,10 | 20,83 | **20,03** | **308,0** |
| ÖRNEK-2, 5,70 m | $h_m + z$ | 0,64 | 1,52 | 13,22 | 20,54 | **19,02** | **389,4** |
| ÖRNEK-2, 5,70 m | $h_m$ | 0,07 | 0,95 | 12,65 | 19,97 | **19,02** | **389,4** |
| BT-AL 03, 8,25 m | $h_m + z$ | 0,89 | 3,38 | 8,20 | 29,09 | **25,71** | **244,3** |
| BT-AL 03, 8,25 m | $h_m$ | 0,06 | 2,55 | 7,37 | 28,26 | **25,71** | **244,3** |

DSK-1 ve BT-AL 03 Yıldız vd. (2022), ÖRNEK-2 Kayabaşı vd. (2016) kitabındandır. ÖRNEK-2'de yalnız manometre yüksekliğiyle bulunan değerler kitabın değerleriyle aynıdır ($P_0 = 0{,}95$, $P_f = 12{,}65$); derinlik katılınca üç basınç da 0,57 kg/cm² büyür, $P_L^*$ ve $E_M$ değişmez.

## Fark derinlikle büyür

Kayma $0{,}1\,z$ olduğundan iki kabulün farkı derinlikle doğrusal artar. BT-AL 03 deneyinin okumaları farklı derinliklerde değerlendirildiğinde:

| Derinlik $z$ (m) | $P_0$ ($h_m + z$) | $P_0$ ($h_m$) | Fark | Farkın $P_0$'a oranı |
|---|---|---|---|---|
| 2 | 2,75 | 2,55 | 0,20 | %7 |
| 5 | 3,05 | 2,55 | 0,50 | %16 |
| 10 | 3,55 | 2,55 | 1,00 | %28 |
| 20 | 4,55 | 2,55 | 2,00 | %44 |
| 30 | 5,55 | 2,55 | 3,00 | %54 |

![Farkın derinlikle büyümesi](./gorseller/hidrostatik-derinlik.png)

*$P_0$ ve $P_f$ iki kabulle derinliğe göre ayrışır; $P_L^*$ ve $E_M$ bütün derinliklerde aynıdır (25,71 ve 244,3 kg/cm²).*

Sığ deneylerde fark küçüktür, 2 m'de 0,2 kg/cm². Derin deneylerde ise $P_0$'ın kendisiyle karşılaştırılabilecek büyüklüğe ulaşır. 21 m'deki bir deneyde $P_0$ derinlik katılınca 3,82'den 5,92 kg/cm²'ye, yani yüzde 55 büyür; $P_L$ yüzde 5 büyür, $P_L^*$ ve $E_M$ yine değişmez.

## Hangi yorumlar etkilenir

Taşıma gücü $P_L^*$'tan, oturma $E_M$'den hesaplandığı için bu iki hesap kabulden bağımsızdır. Etkilenenler, basıncın kendisini kullanan yorumlardır:

- **Yatay gerilme ve $K_0$.** $P_0$, yerindeki yatay gerilmenin kestirimidir. Derinlik katılmazsa $P_0$ küçük çıkar ve sükûnetteki yanal toprak basıncı katsayısı olduğundan küçük yorumlanır. DSK-1 deneyinde ($z = 2$ m), düşey efektif gerilme örnek olarak $\sigma'_{v0} = 0{,}38$ kg/cm² alınırsa $K_0 \approx P_0 / \sigma'_{v0}$ iki kabulle 2,79 ve 2,26 çıkar; aradaki fark yüzde 23'tür. Sığ deneyde $P_0$ küçük olduğu için küçük bir kayma da oranı belirgin biçimde değiştirir.
- **Önkonsolidasyon basıncı.** $P_f$, önkonsolidasyon basıncının kestirimidir ($P_c \approx P_f$). Derinlik katılmazsa zemin olduğundan az aşırı konsolide görünür.
- **$P_L$ ile kurulan korelasyonlar.** SPT bağıntılarının bir kısmı brüt limit basınç $P_L$ ile yazılmıştır; kabule göre farklı sonuç verir.
- **Net limit basıncın başka tanımı.** TS EN ISO 22476-4, net limit basıncı eğriden okunan $P_0$ ile değil, yerindeki yatay gerilmenin hesaplanan değeriyle tanımlar. Bu tanımla $P_L^*$ doğrudan $0{,}1\,z$ kadar değişir. Farklı tanımlarla bulunmuş değerler karşılaştırılırken bu ayrım belirleyicidir.

## Bir istisna: log-log uzatması

Deney limit hacme ulaşmamışsa $P_L$, son kademelerden uzatılarak bulunur. Ters hacim (TS EN ISO 22476-4 D.4.3.2), göreceli hacim ve eğri uzatma yöntemleri sabit kaymayı olduğu gibi taşır; $P_L^*$ değişmez. Log-log yöntemi ise basıncın logaritmasını aldığı için kaymayı tam taşımaz:

$$
\log_{10}(P + c) = \log_{10} P + \log_{10}\!\left(1 + \frac{c}{P}\right)
$$

İkinci terim kademeden kademeye değiştiği için uydurulan doğrunun eğimi de değişir. Plastik evreye iyi girmiş deneylerde etkisi binde birin altındadır. Plastik evreye az girmiş BT-AL 03 deneyinde ise yüzde 2'ye çıkar (38,28 ile 39,06 kg/cm²). Ancak aynı deneyde uzatma yöntemleri arasındaki fark (25,7 ile 39,1 kg/cm²) kabulün etkisinden çok daha büyüktür: Böyle bir deneyde belirsizliğin asıl kaynağı uzatmanın kendisidir.

## Uygulamada ne yapmalı

1. **Taşıma gücü ve oturma için kabul önemli değildir.** İki hesap da $P_L^*$ ve $E_M$ kullanır.
2. **$P_0$, $P_f$ ve $P_L$ ile yorum yapılacaksa derinliği katın.** Su sütunu fiziksel olarak manometreden sondaya uzanır, standartlar da derinliği katar. 20 m'de fark $P_0$'ın neredeyse yarısıdır.
3. **Türkçe kaynakların örnekleriyle ya da bu kabulle hazırlanmış föylerle karşılaştırırken** yalnız manometre yüksekliğini kullanın; $P_L^*$ ve $E_M$ yine tutar.
4. **Basınç doğrudan sondada ölçülüyorsa** (TS EN ISO 22476-4 Tip B ve Tip C) ya da okumalar cihazda düzeltilmişse hidrostatik basınç eklenmez.
5. **Raporda hangi kabulün kullanıldığını belirtin.** Başka bir kaynağın değerleriyle aradaki fark $0{,}1\,z$ kadarsa, kaynak öteki kabulü kullanmıştır. Deney föyünde kabul, hidrostatikli basınç sütunu ile okunan basınç sütununun farkından görülür.

## Kaynaklar

- ASTM D4719-20. *Standard Test Methods for Prebored Pressuremeter Testing in Soils.* ASTM International.
- Clarke B.G. 1995. *Pressuremeters in Geotechnical Design.* Blackie Academic and Professional.
- Kayabaşı A., Cengiz O., Yıldız A. 2016. *Sığ Temellerde Presiyometre Deneyi.* TMMOB Jeoloji Mühendisleri Odası.
- TMMOB Jeoloji Mühendisleri Odası 2020. *Ménard Presiyometresi Deneyi.*
- TS EN ISO 22476-4. *Geoteknik etüt ve deneyler – Arazi deneyleri – Bölüm 4: Ménard presiyometre deneyi.* Türk Standartları Enstitüsü.
- Yıldız A., Gürsoy H., Kayabaşı A. 2022. *Kaya Mekaniği Yerinde Deneyler.* Nobel Akademik Yayıncılık.
