---
# Bu dosya scripts/kilavuz-aktar.mjs ile Yatay Sondaj yardımından üretilir. Elle değiştirmeyin.
title: "Tahkikler"
order: 12
kimlik: "tahkikler"
kaynak: "YataySondaj-Yardim.html#tahkikler"
---
<p>
  Her kartta hesaplanan değer (büyük yazı), sınır değer ve kısa bir açıklama vardır. Bütün tahkikler uygunsa
  durum çubuğunda "Tüm tahkikler uygun." yazar. <span class="durum bilgi">Bilgi</span> kartları yönergenin
  istemediği, bilgi amaçlı hesaplardır ve genel sonucu etkilemez.
</p>

### DSİ yöntemi

<table>
  <tr><th>Tahkik</th><th>Ne karşılaştırılır</th></tr>
  <tr><td>Enkesit gerilmesi</td><td>Halkadaki en büyük gerilme σ<sub>1,2</sub> = N/F ∓ M/W ile çelik emniyet gerilmesi σ<sub>e</sub>.</td></tr>
  <tr><td>Deformasyon</td><td>En büyük yatay ya da düşey deplasman Δ<sub>maks</sub> ile izin verilen deformasyon (% ØD<sub>k</sub>).</td></tr>
  <tr><td>Eksenel gerilme</td><td>İtme kuvvetinden doğan σ<sub>a</sub> = P<sub>itme</sub>/A ile σ<sub>e</sub>. P<sub>itme</sub>, boru çevresindeki zemin gerilmesi,
    sürtünme katsayısı, kılavuz boru boyu ve itme güvenlik katsayısıyla hesaplanır.</td></tr>
  <tr><td>Çok eksenli gerilme</td><td>Eksenel ve çevresel gerilmelerin birleşimi √(σ<sub>a</sub>² − σ<sub>a</sub>·σ + σ²) ile σ<sub>e</sub>.</td></tr>
  <tr><td>Burkulma (AWWA)</td><td>Boruya gelen toplam dış basınç ile AWWA M11'e göre izin verilen burkulma basıncı q<sub>a</sub>.
    Güvenlik katsayısı FS, Z/ØD<sub>k</sub> ≥ 2 ise 2,5, değilse 3,0'dır.</td></tr>
  <tr><td>İzolatör</td><td>İç boru çapı + 2h + montaj boşluğu (koşul 1) ve İç boru çapı + 2h + Δ<sub>maks</sub> (koşul 2) ile kılavuz borunun iç çapı.</td></tr>
  <tr><td>Yüzme</td><td>Yalnız yeraltı suyu varsa: Boru ağırlığı ve üstteki zeminin, kaldırma kuvvetine oranı ile istenen güvenlik katsayısı.</td></tr>
  <tr><td>Euler burkulması <span class="durum bilgi">Bilgi</span></td><td>P<sub>itme</sub> ile P<sub>burk</sub> = π²·E·I / L<sub>k</sub>².</td></tr>
  <tr><td>Zımbalama <span class="durum bilgi">Bilgi</span></td><td>P<sub>itme</sub> ile itme duvarının zımbalama dayanımı V<sub>pr</sub>. Yönerge bu tahkiki inşaat aşamasına bırakır.</td></tr>
</table>

### Eski yöntem

<table>
  <tr><th>Tahkik</th><th>Ne karşılaştırılır</th></tr>
  <tr><td>Gerilme</td><td>En büyük gerilme ile σ<sub>emn</sub> = akma gerilmesi / 1,667.</td></tr>
  <tr><td>Deformasyon</td><td>D<sub>maks</sub> ile %3 ØD<sub>k</sub>.</td></tr>
  <tr><td>Et kalınlığı</td><td>P<sub>itme</sub> = 1,2·μ·ΣP·L<sub>k</sub> ile borunun eksenel kapasitesi.</td></tr>
  <tr><td>Burkulma</td><td>P<sub>itme</sub> ile P<sub>burk</sub> = π²·E·I / L<sub>k</sub>².</td></tr>
  <tr><td>Zımbalama</td><td>P<sub>itme</sub> ile V<sub>pr</sub> = γ·f<sub>ctd</sub>·u·d. Kanat açıklığı x, ØD<sub>k</sub>'den küçük olmalıdır.</td></tr>
  <tr><td>İzolatör</td><td>DSİ yöntemindeki iki koşulun aynısı.</td></tr>
</table>
