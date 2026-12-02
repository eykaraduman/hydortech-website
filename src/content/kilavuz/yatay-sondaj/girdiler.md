---
# Bu dosya scripts/kilavuz-aktar.mjs ile Yatay Sondaj yardımından üretilir. Elle değiştirmeyin.
title: "Girdiler"
order: 11
kimlik: "girdiler"
kaynak: "YataySondaj-Yardim.html#girdiler"
---
<p>
  Birimler girdinin yanında yazılıdır. Sayı kutularında ondalık ayırıcı Windows'un bölge ayarını izler.
  Değeri yazıp <kbd>Tab</kbd> ile sonraki kutuya geçtiğinizde hesap yenilenir.
</p>

### Boru

<table>
  <tr><th>Girdi</th><th class="birim">Birim</th><th>Açıklama</th></tr>
  <tr><td>Dış çap, ØD<sub>k</sub></td><td class="birim">mm</td><td>Kılavuz borunun dış çapı. Model orta çapla (ØD<sub>k</sub> − t) kurulur.</td></tr>
  <tr><td>Et kalınlığı, t</td><td class="birim">mm</td><td>Boru et kalınlığı.</td></tr>
  <tr><td>Çelik sınıfı</td><td class="birim"></td><td>Emniyet gerilmesini belirler. DSİ yönteminde St 33 – St 52 (ör. St 37 için σ<sub>e</sub> = 1440 kg/cm²).</td></tr>
  <tr><td>Elastisite modülü, E</td><td class="birim">kg/cm²</td><td>Çelik için genellikle 2.100.000.</td></tr>
  <tr><td>Çelik birim hacim ağırlığı</td><td class="birim">t/m³</td><td>Boru öz ağırlığı için (genellikle 7,85).</td></tr>
</table>

### Dolgu zemini

<table>
  <tr><th>Girdi</th><th class="birim">Birim</th><th>Açıklama</th></tr>
  <tr><td>Örtü yüksekliği, Z (H)</td><td class="birim">m</td><td>Zemin yüzeyinden boru tepesine kadar olan yükseklik.</td></tr>
  <tr><td>Birim hacim ağırlığı, γ<sub>z</sub></td><td class="birim">t/m³</td><td>Dolgu zemininin doğal birim hacim ağırlığı.</td></tr>
  <tr><td>İçsel sürtünme açısı, φ</td><td class="birim">°</td><td>Gevşeyen zemin genişliğine, Terzaghi yüküne ve yanal katsayıya (K<sub>h</sub> = 1 − sin φ) girer.</td></tr>
  <tr><td>Kohezyon, c</td><td class="birim">kg/cm²</td><td>Terzaghi düşey yükünde kullanılır.</td></tr>
</table>

### Zemin yayı ve Terzaghi (DSİ)

<table>
  <tr><th>Girdi</th><th class="birim">Birim</th><th>Açıklama</th></tr>
  <tr><td>Yay modeli</td><td class="birim"></td><td><b>Çubuk yayı</b>: Yay her çubuk boyunca yayılıdır (varsayılan, SAP2000 modeliyle aynı).
    <b>Düğümde radyal yay</b>: Her düğümde toplanmış radyal yay (yönerge 1.2).</td></tr>
  <tr><td>Zemin elastisite modülü, E<sub>s</sub></td><td class="birim">t/m²</td><td>Zemin yatak katsayısı k = E<sub>s</sub>/((1 + ν)R) bundan hesaplanır.</td></tr>
  <tr><td>Zemin Poisson oranı, ν</td><td class="birim"></td><td>0 ile 0,5 arasında olmalıdır.</td></tr>
  <tr><td>Kemerlenme katsayısı, K</td><td class="birim"></td><td>Terzaghi yükü ve ilave kemer yükü için.</td></tr>
  <tr><td>Zemin üstü sürşarj, q<sub>0</sub></td><td class="birim">t/m²</td><td>Zemin yüzeyindeki yayılı ek yük.</td></tr>
  <tr><td>AWWA E′</td><td class="birim">t/m²</td><td>AWWA M11 burkulma tahkikindeki zemin reaksiyon modülü. 0 girilirse E<sub>s</sub> kullanılır.</td></tr>
  <tr><td>Yanal yükler düşey izdüşüme göre</td><td class="birim"></td><td>İşaretliyse yanal yükler düşey izdüşüm boyuna, değilse eleman boyuna uygulanır.</td></tr>
</table>

### Yeraltı suyu (DSİ, isteğe bağlı)

<table>
  <tr><th>Girdi</th><th class="birim">Birim</th><th>Açıklama</th></tr>
  <tr><td>Yeraltı suyu var</td><td class="birim"></td><td>İşaretlenince aşağıdaki girdiler açılır. Su seviyesi boru tabanının altındaysa etkisi olmaz.</td></tr>
  <tr><td>Su seviyesi derinliği, h<sub>w</sub></td><td class="birim">m</td><td>Zemin yüzeyinden ölçülür.</td></tr>
  <tr><td>Doygun birim hacim ağırlık, γ<sub>doy</sub></td><td class="birim">t/m³</td><td>Batık birim hacim ağırlık γ′ = γ<sub>doy</sub> − 1 olarak alınır.</td></tr>
  <tr><td>İtme sürtünmesi</td><td class="birim"></td><td><b>Toplam gerilme</b>: Su basıncı dahil (güvenli taraf). <b>Efektif gerilme</b>: Su basıncının payı çıkarılır.</td></tr>
  <tr><td>Yüzme güvenlik katsayısı</td><td class="birim"></td><td>Yüzme tahkikinde istenen en küçük güvenlik katsayısı.</td></tr>
</table>

### Trafik

<table>
  <tr><th>Girdi</th><th class="birim">Birim</th><th>Açıklama</th></tr>
  <tr><td>Trafik türü (DSİ)</td><td class="birim"></td><td>Karayolu H30-S24, demiryolu Cooper E80 ya da elle girilen q<sub>trafik</sub>.
    Cooper E80 tablosu 0,9–12,2 m örtü yüksekliği için tanımlıdır.</td></tr>
  <tr><td>Taşıt ağırlığı, W</td><td class="birim">t</td><td>Karayolu trafik yükü için.</td></tr>
  <tr><td>Şerit sayısı</td><td class="birim"></td><td>Trafik yüklü şerit sayısı (DSİ: 1, 2 ya da 4; eski yöntem: n).</td></tr>
  <tr><td>q<sub>trafik</sub></td><td class="birim">t/m²</td><td>Elle girilen düşey trafik yükü. Eski yöntemde 0 girilirse W ve n'den hesaplanır.</td></tr>
</table>

### Mesnetler (eski yöntem)

<p>
  Analiz düzlemde yapıldığından yalnız yatay (T1), düşey (T3) ve dönme (R2) serbestlikleri etkilidir.
  <b>Restraints1</b> tepe-taban ve yan düğümleri, <b>Restraints2</b> 17 ve 21 numaralı düğümleri tutar.
  "Varsayılanı" düğmeleri eklentinin değerlerini geri getirir. Restraints2 seçilip hiçbir serbestlik tutulmazsa
  model kararsız olur ve hesap hata verir.
</p>

### İtme

<table>
  <tr><th>Girdi</th><th class="birim">Birim</th><th>Açıklama</th></tr>
  <tr><td>İtme güvenlik katsayısı (DSİ)</td><td class="birim"></td><td>İtme kuvvetine uygulanan katsayı.</td></tr>
  <tr><td>İzin verilen deformasyon (DSİ)</td><td class="birim">% ØD<sub>k</sub></td><td>Deformasyon tahkikinin sınırı (ör. %3).</td></tr>
  <tr><td>Sürtünme katsayısı, μ</td><td class="birim"></td><td>Boru ile zemin arasındaki sürtünme.</td></tr>
  <tr><td>Kılavuz boru boyu, L<sub>k</sub></td><td class="birim">m</td><td>İtilen boru boyu; itme kuvveti ve Euler burkulması buna bağlıdır.</td></tr>
</table>

### İtme duvarı (zımbalama)

<p>
  Hidrolik pistonların yaslandığı ağırlık duvarının boyutları: kitle yüksekliği H<sub>kitle</sub>, kanat genişliği a,
  kanatlar arası açıklık x, dayanma betonu kalınlığı X<sub>1</sub>, montaj betonu genişliği N, tabliye betonu boyu
  L<sub>beton</sub>, katsayı γ ve beton çekme dayanımı f<sub>ctd</sub>. Varsayılanlar Excel şablonundaki değerlerdir;
  krokisi PDF raporundadır.
</p>

### İzolatör

<p>
  Kılavuz boruya sokulan iç borunun çapı ØD<sub>iç</sub>, izolatör yüksekliği h ve montaj boşluğu. İç boru,
  izolatörleriyle birlikte kılavuz borunun iç çapına sığmalıdır. Krokisi PDF raporundadır.
</p>

### Rapor başlığı

<p>
  Proje, yüklenici, kapsam, yapan ve kontrol bilgileri Excel ve PDF raporlarının sayfa başlıklarına yazılır.
  Hesabı etkilemez.
</p>
