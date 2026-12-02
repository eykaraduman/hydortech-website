---
# Bu dosya scripts/kilavuz-aktar.mjs ile Yatay Sondaj yardımından üretilir. Elle değiştirmeyin.
title: "Proje dosyaları"
order: 3
kimlik: "proje"
kaynak: "YataySondaj-Yardim.html#proje"
---
<p>
  Projeler <code>.ysondaj</code> uzantılı dosyalara kaydedilir. Dosya bütün girdileri ve rapor başlığı bilgilerini
  (proje, yüklenici, kapsam, yapan, kontrol) içerir; sonuçlar dosyada saklanmaz, açılınca yeniden hesaplanır.
</p>
<ul>
  <li><b>Yeni</b>: Varsayılan girdilerle adsız bir proje başlatır.</li>
  <li><b>Aç</b>: Kayıtlı bir projeyi açar. Kurulumda "<code>.ysondaj</code> dosyalarını ilişkilendir" seçildiyse dosyaya
    Gezgin'de çift tıklamak da projeyi açar.</li>
  <li><b>Kaydet / Farklı kaydet</b>: Projeyi yazar. Kaydedilmemiş değişiklik varsa pencere başlığında proje adının yanında
    <code>*</code> görünür; programı kapatırken ya da başka proje açarken kaydetmek isteyip istemediğiniz sorulur.</li>
</ul>
<div class="not">
  <p>Program kapanırken girdiler ayrıca "son oturum" olarak saklanır ve bir sonraki açılışta geri gelir. Bu, proje
  dosyasının yerini tutmaz: Çalışmanızı her zaman <code>.ysondaj</code> dosyası olarak kaydedin.</p>
</div>
