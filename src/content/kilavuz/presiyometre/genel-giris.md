---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Yazılıma giriş"
order: 0
kimlik: "genel.giris"
kaynak: "00-giris.md"
---
## Ne işe yarar

Yazılım presiyometre deney verilerinden düzeltilmiş deney eğrisini üretir, taşıma
gücü ve oturma hesabını yapar, sonuçları rapora dönüştürür. Bir proje içinde
birden çok sondaj kuyusu tutulabilir.

## Ana bölümler

Soldaki menü bölümleri iş sırasıyla altı grupta toplar:

| Grup | Bölüm | İçerik |
|---|---|---|
| Deneyler | Kalibrasyon | Kalibrasyon kayıtları, deney eğrisi ve deney föyü |
| Proje | Veri girişi | Proje bilgileri, kuyular, temel, zemin tabakaları ve deney sonuçları |
| Hesap | Taşıma gücü, Oturma, Özet | Taşıma gücü, oturma ve bütün kuyuların özeti |
| Çıktı | Rapor | PDF ve Word çıktısı, uygulama içinde önizleme |
| Korelasyon | Korelasyonlar | Deney verisinden korelasyonla bulunan zemin parametreleri, her bağıntının kaynağıyla |
| Araçlar | Katsayılar | k, α, λc, λd ve oturma artış oranını projeden bağımsız okuma, okunan değer grafikte işaretli ([Katsayılar](/yazilim/presiyometre/kilavuz/referans-katsayilar/)) |
| Örnekler | Örnekler | Programın, kitapların ve literatürün örnekleri ile kendi eklediğiniz örnekler |

Formüller, hesabın yöntemi, kaynakları, çizelgeleri ve abakları bu yardım
sayfalarındadır. Her ekranın başlığındaki **?** düğmesi ya da **F1** tuşu o
ekranın konusunu açar. Üst menüdeki **Yardım** içindekileri, formülleri,
referansları ve örnekleri açar. Deneme süresi ve lisans
[Lisans ve deneme sürümü](/yazilim/presiyometre/kilavuz/program-lisans/) sayfasında anlatılır.

## İş sırası

Yeni bir projede çalışma çoğunlukla şu sırayı izler:

1. **Veri girişi:** proje bilgilerini yazın, kuyuları açın, her kuyunun temelini,
   yeraltı suyunu ve zemin tabakalarını girin.
2. **Kalibrasyon:** sonda takımının hacim ve basınç kalibrasyonunu girin ya da
   dosyadan aktarın.
3. **Deney eğrisi:** deney formlarını girin ya da föyleri aktarın, değerleri
   denetleyip deney sonuçlarına aktarın. Deney sonuçları elinizde hazırsa
   bu adımı atlayıp onları Veri girişinde çizelgeye yazın ya da dosyadan aktarın.
4. **Taşıma gücü ve Oturma:** emniyet faktörü ve oturma sınırı
   Veri girişinin Genel bölümünde, abak zemin sınıfı, zemin türü ve proje
   yükü derinlik çizelgesinde girilir. Gömülme ve hesap kurallarını bu
   ekranlarda seçin, kuyu kuyu sonuçlara bakın.
5. **Özet:** bütün kuyuların sonuçlarını karşılaştırın, uyarı panelini
   gözden geçirin.
6. **Rapor:** raporu önizleyin, PDF ya da Word olarak kaydedin.

## Kuyu şeridi

Taşıma gücü, oturma, korelasyonlar, deney eğrisi ve deney föyü ekranlarının
üstünde kuyu şeridi durur. Kuyu yalnız buradan seçilir, seçim bütün ekranlarda geçerlidir.
Kuyunun birden çok temel derinliği varsa yanında derinlik seçicisi çıkar.
Şeritte seçili kuyunun ve derinliğin Df/B, L/B, R, k ve α değerleri yazar. **Kuyuları
düzenle** düğmesi Veri girişine götürür. Kuyular orada eklenir ve silinir, temel ve
yeraltı suyu orada girilir.

## Uyarılar

Durum çubuğunun sağındaki rozet projedeki uyarı sayısını gösterir. Hata
varsa kırmızı, yalnız dikkat varsa sarıdır. Rozete tıklayınca sağda uyarı
paneli açılır. Panel bütün projeyi tarar:

- Veri girişindeki geçersiz alanlar ve zemin tabakası sorunları
- Kalibrasyon kayıtlarının ve bütün deneylerin değerlendirme uyarıları
- Her kuyunun taşıma gücü ve oturma uyarıları

Her kartın üstünde uyarının yeri yazar (kuyu ve ekran). Karta tıklayınca o
ekrana, o kuyuya ve deneyse o deneye gidilir. Bilgi iletileri sayıya girmez,
**Bilgi iletilerini de göster** işaretlenince listelenir. Ekranlardaki uyarı
kartları yerinde durur, panel yalnız hepsini bir arada gösterir.

## Çizelgelere yapıştırma

Deney sonuçları, zemin tabakaları, deney formu, dört kalibrasyon çizelgesi ve
korelasyonların elle giriş çizelgesi Excel ya da Word çizelgesinden
yapıştırılabilir. Hücreleri kopyalayın, sonra şunlardan birini yapın:

- çizelgeyi seçip **Ctrl+V**'ye basın,
- çizelgenin yanındaki **Panodan yapıştır** düğmesine basın,
- çizelgeye sağ tıklayıp menüden **Panodan yapıştır**'ı seçin.

Aynı sağ tuş menüsünde **Üste satır ekle** ve **Alta satır ekle** seçili
satırın üstüne ya da altına boş satır açar. **Satırı sil** seçili satırı,
**Bütün satırları sil** çizelgenin bütün satırlarını siler. Silme Ctrl+Z ile
geri alınır.

- Satırlar seçili satırdan ve seçili sütundan başlayarak yazılır. Satır
  yetmezse sona eklenir. Seçili satır yoksa hepsi sona eklenir.
- Ondalık ayracı nokta da virgül de olabilir.
- Başlık satırı kendiliğinden atlanır.
- Okunamayan sayı hücresi değişmez, durum satırında kaç hücre okunamadığı yazar.
- Hücre düzenlenirken Ctrl+V yalnız o hücreye yapıştırır.

## Satırları sürükleyerek taşıma

Kuyu, kalibrasyon ve deney listelerinde ve düzenlenebilir çizelgelerde bir
satır fareyle basılı tutulup yukarı ya da aşağı sürüklenerek taşınır.
Bırakılacak yer mavi bir çizgiyle gösterilir.

- Sürükleme metin kutusunda, seçim kutusunda ve düğmede başlamaz. Satırın
  boş bir yerinden ya da yazısından tutun.
- Temel derinlikleri çizelgesinde en üstteki satır ana derinliktir. Bir
  satırı en üste taşımak onu ana derinlik yapar.
- Taşıma geri alınabilir.

## Geri alma

**Düzen > Geri al** (Ctrl+Z) son değişikliği geri alır, **Yinele** (Ctrl+Y)
yeniden uygular. Kaydedilen her şey geri alınabilir: kuyular, temel, deney
sonuçları, tabakalar, kalibrasyonlar, deneyler ve hesap seçenekleri. Art arda
yapılan değişiklikler (bir yapıştırma gibi) tek adımda geri alınır. Son 100
adım tutulur. Proje açılınca ya da yeni proje başlayınca geçmiş silinir.

Bir metin kutusunun içindeyken Ctrl+Z önce kutudaki yazmayı geri alır.

## Pencere boyutu ve tema

Ekranlar pencere genişliğine uyar. Dar pencerede yan yana duran bölümler
(çizelge ile grafiği, liste ile formu) alt alta dizilir, soldaki menü daralır
ve bölüm açıklamaları gizlenir. Gizlenen açıklama, fare menü ögesinin
üstüne gelince görünür.

Tema **Dosya > Ayarlar** penceresinden seçilir: sistemi izle, açık ya da koyu.
Grafikler, deney föyü ve rapor önizlemesi iki temada da beyaz zeminde kalır,
basılan çıktıyla aynı görünür.

## Otomatik kayıt ve kurtarma

Kaydedilmemiş değişiklik varken program çalışmayı dakikada bir kurtarma
dosyasına yazar. Proje dosyanıza dokunmaz, kaydetmeden çıkmayı seçebilirsiniz.
Proje kaydedilince ya da program olağan kapanınca kurtarma dosyası silinir.

Program elektrik kesintisi ya da beklenmeyen bir hata yüzünden kapanırsa,
sonraki açılışta kaydedilmemiş çalışma bulunduğu söylenir:

- **Geri yükle** çalışmayı açar. Proje kaydedilmemiş sayılır, kaydedince asıl
  dosyası güncellenir.
- **Sil** kurtarma dosyasını siler.
- **Sonra karar ver** dosyayı bırakır, soru sonraki açılışta yinelenir.

## Son açılanlar

**Dosya > Son açılanlar** son açılan ya da kaydedilen sekiz projeyi gösterir.
Taşınmış ya da silinmiş dosya seçilince listeden çıkarılır.

## Hata günlüğü ve sürüm

Beklenmeyen bir hata olursa program kısa bir ileti gösterir ve çalışmayı
sürdürür. Kaydedilmemiş çalışma önce kurtarma dosyasına yazılır. Hatanın
ayrıntısı günlük dosyasına yazılır. Destek isterken **Yardım > Hakkında**
penceresindeki **Hata günlüğü klasörünü aç** düğmesiyle dosyayı bulup
gönderin. Günlükler 30 gün saklanır.

**Hakkında** penceresi program sürümünü, çalıştığı ortamı ve PDF motorunu
gösterir. Kullanılan üçüncü taraf bileşenlerin lisans bildirimleri programın
kurulu olduğu klasördeki `UcuncuTarafBildirimleri.txt` dosyasındadır.

## Klavye kısayolları

| Tuş | İşi |
|---|---|
| Ctrl+N | Yeni proje |
| Ctrl+O | Proje aç |
| Ctrl+S | Kaydet |
| Ctrl+Shift+S | Farklı kaydet |
| Ctrl+Z | Geri al |
| Ctrl+Y | Yinele |
| Ctrl+V | Seçili çizelgeye yapıştır |
| F1 | Açık ekranın yardımı |

Şablon düzenleyicide Ctrl+S şablonu kaydeder, F5 önizlemeyi yeniler.

## Belgeler

**Yardım > Belgeler** programla gelen PDF belgelerini açar:

- **Elle hesap:** kalibrasyon, taşıma gücü ve oturma hesaplarının çözümlü
  örnekleri; basınç kalibrasyonundan membran düzeltmesi; hidrostatik kabulün net limit basınca ve modüle etkisi; sığ,
  yarı derin ve derin temelde gömülme derinliği.
- **Kabul raporları:** eşdeğer gömülme ile temel derinliği, hidrostatik yük.
- **Sunum:** programın tanıtım sunumu.

Belge açılınca sistemin PDF görüntüleyicisinde açılır.

## Açılış

Program boş bir projeyle açılır: kuyu ve deney yok. Kuyu Veri girişi
ekranındaki **Ekle** düğmesiyle açılır.
Örnek veri soldaki menünün **Örnekler** sayfasından ya da veri girişindeki
**Örnek veri** düğmesinden yüklenebilir. **Yardım > Örnekler** de bu sayfayı açar.

**Örnek-1** bütün ekranları ve raporları denemek için
hazırlanmış eksiksiz bir proje açar. Değerler uydurmadır, ölçüm değildir:

- Dört kuyu: dikdörtgen radye, şerit, kare ve daire temel. Her kuyuda iki ya
  da üç temel derinliği vardır.
- Zemin tabakaları, yeraltı suyu, koordinatlar ve deney logu bilgileri
- 60 dolayında deney: ham okumaları ve 15, 30, 60 saniye hacimleriyle. Her
  deneyin föyü ve eğrisi vardır.
- Kalibrasyon kayıtları: her kayıt en çok sekiz deneyde kullanılır.
- Deney sonuçları çizelgesi okumalardan programın hesabıyla bulunmuştur.

Açık projede kaydedilmemiş değişiklik varsa önce kaydetmek isteyip
istemediğiniz sorulur. Örnek kaydedilmemiş bir proje olarak açılır,
**Kaydet** ile istediğiniz yere yazılabilir.

Öteki örnekler kitaplardan ve literatürden alınmıştır. Kimi yeni proje olarak
açılır (taşıma gücü ve oturma örnekleri), kimi kalibrasyon ve deneyleri açık
projeye ekler. Sayfada örneği seçince içeriği, kaynağı (kitap ya da makale ve
sayfa) ve nasıl yükleneceği görünür, **Yükle** düğmesi yükler. Bütün örneklerin listesi
Örnekler ve kaynakları sayfasındadır. Kaynağın kendi sonuçları
proje notunda, kalibrasyonun açıklamasında ve deneyin notlarında yazar.

## Kurum adı ve logo

Kurum ya da firma adı, birimi ve logosu **Dosya > Ayarlar** penceresinde girilir.
Ekranın üstünde, rapor sayfalarının alt bilgisinde, deney föyünde ve deney
logunda yazar. Ayar boşsa rapor alt bilgisinde program adı yazar. Boş
bırakılan alan basılmaz. Logo PNG, JPEG, BMP ya da WebP olabilir, en uzun
kenarı 600 beneğe küçültülerek saklanır.

Ayar projeye değil kullanıcıya bağlıdır, bütün projelerde geçerlidir. Kullanıcı
klasöründe `Presiyometre/ayarlar.json` dosyasında durur.

Ekranda ve raporun hesap bölümlerinde yöntem ve kaynak anlatılmaz. Bunlar
yardımın [referans sayfalarında](/yazilim/presiyometre/kilavuz/referans-cizelgeler/) ve raporun
Referanslar bölümünde toplanır.
