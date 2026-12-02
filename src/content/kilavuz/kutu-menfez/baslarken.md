---
# Bu dosya scripts/kilavuz-aktar.mjs ile Kutu Menfez Statik yardımından üretilir. Elle değiştirmeyin.
title: "Başlarken"
order: 0
kimlik: "baslarken"
kaynak: "yardim.md # Başlarken"
---
HydorTech Kutu Menfez Statik, bir, iki, üç ya da dört gözlü betonarme kutu menfezleri 1 m genişliğindeki bir şerit üzerinden çözer. Program yükleri hesaplar, hareketli yük analizini yapar, kesit tesirlerini bulur ve donatıyı AASHTO LRFD ile TS500'e göre seçer. Sonuçlar PDF raporu olarak yazılır, model SAP2000'e aktarılabilir.

## Ekran düzeni

- **Sol panel:** girdiler. Her bölüm başlığına tıklanarak açılıp kapanan bir karttır.
- **Üst kartlar:** AASHTO ve TS500 donatı durumu, hareketli yük ve dolgu yükünün özeti.
- **Sekmeler:** Kesit tesirleri, Donatı, Kesme, PDF rapor ve Yükler.
- **Alt çubuk:** hesabın durumu ve lisans bilgisi. Hesap sürerken sağda bir ilerleme çubuğu görünür.

## Hesap nasıl başlar?

Hesap için bir düğmeye basmak gerekmez. Bir girdi değiştiğinde program kısa bir süre bekler ve hesabı arka planda yeniden yapar. Girdiler geçersizse (örneğin içsel sürtünme açısı deprem katsayısına göre çok küçükse) sonuç alanının üstünde kırmızı bir uyarı çıkar. Uyarıdaki girdi düzeltilince sonuçlar yeniden gelir.

## İlk adımlar

- Dosya menüsünden **Yeni** ile boş bir proje açın ya da **Aç** ile kayıtlı bir projeyi yükleyin.
- Sol paneldeki girdileri doldurun. Bir alanın üzerinde beklerseniz açıklaması görünür.
- Sonuçları sekmelerde inceleyin, **Rapor** düğmesiyle PDF raporuna bakın.
- Projeyi **Kaydet** ile saklayın.
