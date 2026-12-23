---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Lisans ve deneme sürümü"
order: 50
kimlik: "program.lisans"
kaynak: "50-lisans.md"
---
## Deneme sürümü

Program ilk açılıştan sonra bir hafta bütün işlevleriyle çalışır. Kalan gün
durum çubuğunun sağında yazar. Deneme bitince program **salt okunur** olur:
projeler açılır, hesaplar ve rapor önizlemesi görülür ama proje kaydedilemez.
Rapor ve deney logu PDF ya da DOCX olarak kaydedilemez, örnekler sayfasına
kendi örneğiniz eklenemez, otomatik kurtarma dosyası yazılmaz.

## Lisans almak

1. **Yardım > Lisans** penceresini açın.
2. **Bu bilgisayarın istek kodu** 24 karakterlik bir koddur
   (`252B1V-0CB5QJ-08HNAW-FWQBJK` gibi). **Kopyala** ile alın ve satıcıya
   e-postayla gönderin. Kod telefonda da okunabilir, karışan harf (O ve 0,
   I ve 1) taşımaz.
3. Satıcı size bir lisans metni ya da `.lic` dosyası gönderir.
4. Metnin tamamını kopyalayıp **Panodan yapıştır** düğmesine basın ya da
   dosyayı **Dosyadan yükle** ile açın. Metni kutuya elle yapıştırıp
   **Yükle** de diyebilirsiniz.

Lisans bu bilgisayara bağlıdır. İstek kodu bilgisayarın üç izinden çıkar:
Windows kurulumu, sistem diski ve donanım. Üçünden ikisi tuttuğu sürece
lisans geçerli kalır. Disk değişince ya da Windows yeniden kurulunca lisans
düşmez. İkisi birden değişirse (yeni bilgisayar) yeni istek kodu gönderin.

İstek kodunda kişisel bilgi yoktur. Kod bilgisayarın donanım bilgisinin
geri çevrilemeyen özetidir.

## Lisans türleri

| Tür | Anlamı |
|---|---|
| Sürekli | Süresiz kullanım. |
| Süreli | Son kullanım gününe kadar. Sonra program salt okunur olur. |

Lisans penceresi lisans numarasını, kullanıcıyı ve geçerliliği gösterir.
Süreli lisansın son 30 gününde kalan gün durum çubuğunda yazar.

## Sorunlar

| İleti | Ne yapmalı |
|---|---|
| Lisans metni okunamadı | Metni baştaki `-----PRESIYOMETRE LISANSI-----` satırından sondaki `-----LISANS SONU-----` satırına kadar eksiksiz kopyalayın. |
| Lisansın imzası tutmuyor | Metin değişmiş. Satıcının gönderdiği metni ya da dosyayı yeniden kullanın. |
| Bu lisans başka bir bilgisayar için düzenlenmiş | Bu bilgisayarın istek koduyla yeni lisans isteyin. |
| Lisansın süresi doldu | Satıcıdan yenileme isteyin. Aynı istek kodu yeter. |
| Bilgisayarın saati geri alınmış | Tarihi ve saati düzeltip programı yeniden açın. |

Kurulu lisans geçersizse ve deneme süresi bitmediyse program deneme olarak
tam çalışır, pencere sorunu yine yazar.

## Lisansı kaldırmak

**Lisansı kaldır** kurulu lisansı bu bilgisayardan siler. Deneme süresi
yeniden başlamaz. Bilgisayar değiştirirken yeni bilgisayarın istek kodunu
satıcıya gönderin.
