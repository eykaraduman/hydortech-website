---
# Bu dosya scripts/kilavuz-aktar.mjs ile Yatay Sondaj yardımından üretilir. Elle değiştirmeyin.
title: "Ekran düzeni"
order: 2
kimlik: "ekran"
kaynak: "YataySondaj-Yardim.html#ekran"
---
![Programın ana penceresi: üstte menü ve araç çubuğu, solda girdiler, sağda tahkik kartları ve sonuç sekmeleri.](./gorseller/ana-pencere.png)

*Ana pencere (DSİ yöntemi).*

<table>
  <tr><th>Bölüm</th><th>İçerik</th></tr>
  <tr><td>Menü</td><td><b>Dosya</b> (proje, raporlar), <b>SAP2000</b> (modeli aktarma), <b>Yardım</b> (bu kılavuz, lisans, sürüm bilgisi).</td></tr>
  <tr><td>Araç çubuğu</td><td>Sık kullanılan komutlar: yeni, aç, kaydet; Excel raporu, PDF raporunu göster ve kaydet;
    SAP2000 metin modeli, SAP2000'de oluştur ve çöz; kullanım kılavuzu. Fareyle üzerine gelince komutun adı ve kısayolu görünür.</td></tr>
  <tr><td>Girdiler (sol)</td><td>Katlanabilir gruplar hâlinde hesap girdileri. Grup başlığına tıklayarak grubu kapatıp açabilirsiniz.
    Seçilen yönteme göre yalnız o yöntemde kullanılan gruplar görünür.</td></tr>
  <tr><td>Tahkik kartları (sağ üst)</td><td>Her tahkikin hesaplanan değeri, sınırı ve durumu:
    <span class="durum uygun">Uygun</span> <span class="durum degil">Uygun değil</span>
    <span class="durum bilgi">Bilgi</span>.</td></tr>
  <tr><td>Sonuç sekmeleri (sağ alt)</td><td>Kesit tesirleri, şekil değiştirme, yükler, gerilmeler, deplasmanlar ve PDF rapor önizlemesi.</td></tr>
  <tr><td>Durum çubuğu</td><td>Solda son işlemin sonucu ("Tüm tahkikler uygun.", "Kaydedildi: …"), sağda lisans durumu.</td></tr>
</table>
<p>
  Girdilerde geçersiz bir değer varsa (ör. sıfır örtü yüksekliği) sonuç bölmesinin üstünde kırmızı bir uyarı
  çıkar ve sonuçlar son geçerli hesapta kalır. Uyarıdaki girdiyi düzeltince hesap yenilenir.
</p>
