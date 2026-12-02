---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Rapor çıktısı"
order: 40
kimlik: "rapor.cikti"
kaynak: "40-rapor.md"
---
## Ne işe yarar

Raporu PDF ve Word (DOCX) olarak üretir. Önizleme basılacak PDF'in kendisinden
çizilir, ekranda görünen ile kaydedilen dosya aynıdır.

## Rapor türleri

| Tür | İçerik |
|---|---|
| Sonuç raporu | Giriş, deney sonuçları, taşıma gücü, oturma, sonuç özeti, derinlik profili grafikleri, deney logları, uyarılar; EK-1 formüller ve referanslar, EK-2 korelasyonlar |
| Presiyometre deney raporu | Deneylerin özeti, her kuyu için kalibrasyon değerleri, her deney için bir sayfalık föy |
| Şablonlu sonuç raporu | Kurum biçiminde rapor, metni düzenlenebilir şablondan gelir ([Şablonlu rapor](/yazilim/presiyometre/kilavuz/rapor-sablon/)) |
| Korelasyon raporu | Korelasyonla bulunan zemin parametreleri: kuyu başına özet, her deneyin bütün değerleri, bağıntılar ve kaynakları |

## Sonuç raporunun bölümleri

Sonuç raporu şu sırayla basılır:

1. **Giriş ve proje bilgileri.** Seçenekle kaldırılabilir, o zaman rapor deney sonuçlarıyla başlar.
2. **Deney sonuçları.** Her kuyunun zemin tabakaları ve deney sonuçları çizelgesi.
3. **Taşıma gücü, oturma ve sonuç özeti.** Her zaman yer alır.
4. **Derinlik profili grafikleri.** Her kuyu için net limit basınç ve modül profili.
5. **Presiyometre deney logları.** Her kuyunun log sayfaları.
6. **Uyarılar.** Hesabın dikkat ve hata uyarıları.
7. **EK-1: Formül Bağıntıları, Referans Çizelge ve Abaklar.** Önce hesapta kullanılan bağıntılar (taşıma gücü, oturma), sonra yöntem, kaynaklar, hesap seçenekleri, çizelgeler ve abaklar ([Referans çizelgeleri ve abaklar](/yazilim/presiyometre/kilavuz/referans-cizelgeler/)). Formüller hesap bölümlerinde değil, yalnız bu ektedir.
8. **EK-2: Korelasyonlar.** Her kuyu için deneylerin cu, φ', E ve qc değerleri, altında kullanılan bağıntılar ve kaynakları ([Korelasyonlar](/yazilim/presiyometre/kilavuz/rapor-korelasyonlar/)).

## Rapor ekranı

Soldaki panel yukarıdan aşağı çalışma sırasıyla dizilir:

- **Rapor türü.** Dört türden biri seçilir.
- **İçerik.** Yalnız seçili türe uyan seçenekler görünür. Sonuç raporunda bölümler rapordaki sırayla listelenir. Deney sonuçları ile taşıma gücü, oturma ve sonuç özeti her zaman yer aldığı için işaretli ve kapalıdır. EK-1'in iki parçası ayrı seçilir, ikisi de kapalıysa EK-1 basılmaz. Şablonlu sonuç raporunda yalnız deney logları seçilir, deney ve korelasyon raporunun içerik seçeneği yoktur.
- **Şablon.** Yalnız şablonlu sonuç raporunda görünür.
- **Sayfa alt bilgisi.** Kurum logosu ve adı.
- **Üret ve kaydet.** **Önizle**, **PDF kaydet...**, **DOCX kaydet...** ve **Deney loglarını ayrı PDF yap...** bir aradadır. Durum ve hata iletisi hemen altında yazar.

Korelasyon bölümünün veri kaynağı Korelasyonlar ekranındaki seçimdir: kuyu verisi seçiliyse deney sonucu olan bütün kuyular, elle girilen değerler seçiliyse yalnız onlar. b katsayısı ve Poisson oranı da o ekrandan gelir.

Taşıma gücü ve oturma girdileri temelden temele değişiyorsa rapor ilgili bölümde "Taşıma gücü girdileri" ve "Oturma girdileri" çizelgelerini basar. Sonuç özetinde sınırı aşan değer her temelin kendi proje yüküne ve oturma sınırına göre işaretlenir. k abağı kullanılan her zemin sınıfı için ayrı basılır.

Deney raporuna deney ve kalibrasyon uyarıları girmez, ekranda ve uyarı panelinde görünür. Değerlendirilemeyen deneyin nedeni föyünde yazar.

## Önizleme ve kaydetme

1. Rapor türünü ve içerik seçeneklerini seçin.
2. **Önizle** raporu üretir ve sayfaları sağda gösterir. Üretim birkaç saniye sürebilir.
3. **PDF kaydet...** ya da **DOCX kaydet...** ile dosyayı yazın.

Veriler ya da içerik seçenekleri değişince önizleme geçersiz olur, **Önizle** ile yeniden üretin. Önizlemenin üstündeki şeritte **−** ve **+** düğmeleri yakınlaştırır, **Genişliğe sığdır** sayfayı pencere genişliğine, **%100** gerçek boyutuna getirir.

**Deney loglarını ayrı PDF yap...** bütün kuyuların presiyometre deney loglarını rapordan bağımsız tek bir PDF dosyasına yazar. Log her sayfada 20 m gösterir, deneyi ve temeli olmayan sayfa basılmaz.

Program salt okunurken (deneme bitmiş ya da lisans süresi dolmuş) rapor
önizlenir, kaydedilemez ([Lisans ve deneme sürümü](/yazilim/presiyometre/kilavuz/program-lisans/)).

## Kurum adı ve logo

Rapor sayfalarının alt bilgisindeki kurum adı, birimi ve logo **Dosya > Ayarlar**
penceresinden gelir ([Yazılıma giriş](/yazilim/presiyometre/kilavuz/genel-giris/#kurum-adi-ve-logo)).
Boş bırakılan alan basılmaz.

**Sayfa alt bilgisi** bölümündeki **Kurum logosu** ve **Kurum adı** kutuları
alt bilgide ne basılacağını seçer. Seçim saklanır, sonraki raporlarda da
geçerlidir. İkisi de kapalıysa ya da kurum ayarı boşsa alt bilgide program adı
yazar. Sayfa numarası her zaman basılır.

## Sayı ve birim yazımı

Binlik ayracı kullanılmaz, ondalık ayracı noktadır. Üslü birimler üst simgeyle
yazılır (kg/cm², cm³).

Çizelgelerin sayı sütunlarında ondalık ayraçları alt alta gelir.

## Sınırı aşan değerler

Sonuç raporunun sonuç özetinde iki tür değer kırmızı zeminde koyu kırmızı
yazılır:

- Sürşarjlı emniyetli taşıma gücü proje yükünden küçükse taşıma gücü
- Oturma, oturma sınırından büyükse oturma

İşaretli değer varsa çizelgenin altındaki açıklama işaretin anlamını yazar.
Şablonlu raporda oturma birim yük başına verildiği için işaret yoktur.
