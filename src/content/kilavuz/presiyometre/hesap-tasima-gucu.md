---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Taşıma gücü hesabı"
order: 30
kimlik: "hesap.tasima-gucu"
kaynak: "30-tasima-gucu.md"
---
## Ne işe yarar

Seçili kuyunun temeli için emniyetli taşıma gücünü hesaplar. Kuyular ve
temelleri Veri girişi bölümünde tanımlanır. Bu ekrandaki girdiler kuyu
şeridinde seçili temel derinliğine aittir.

## Temel başına girdiler

Her temel derinliği kendi zemin birimine oturur. Bu yüzden taşıma gücü ve
oturma girdileri (abak zemin sınıfı, gömülme, "temel tabanı üstünü kullanma"
seçeneği, elle k, proje yükü, zemin türü, Ed seçimi, artış oranı uygulaması)
her kuyunun her temel derinliği için ayrı seçilir. Abak zemin sınıfı, zemin
türü ve proje yükü Veri girişindeki temel derinlikleri çizelgesinde girilir.
Emniyet faktörü ve oturma sınırı bütün temeller için tektir,
Veri girişinin **Genel** bölümünde girilir
([Genel](/yazilim/presiyometre/kilavuz/proje-sondajlar/#genel)). Taşıma gücü ve Oturma ekranları
bunları çerçeveli kutuda yalnız gösterir.

- Ekranın üstündeki yazı girdilerin hangi kuyunun hangi temeline ait
  olduğunu söyler. Başka temel kuyu şeridinden ya da Veri girişindeki
  çizelgeden seçilir.
- Girdisi değiştirilmemiş temel projenin öntanımlı girdilerini kullanır,
  yazı bunu da belirtir.

- Yeni kuyu son kuyunun temel girdileriyle başlar.

Eski sürümde kaydedilmiş projede bütün temeller projenin girdilerini kullanır,
sonuçlar değişmez. Özet çizelgesi her temelin zemin sınıfını ve proje yükünü
gösterir, raporlar farklı girdileri temel başına çizelgeyle yazar.

## Alanlar

| Alan | Anlamı |
|---|---|
| Abak zemin sınıfı | k abağının zemin sınıfı: kil, silt, kum ve çakıl, kaya. Veri girişindeki çizelgede seçilir, burada yalnız gösterilir |
| Abağa girilen gömülme | Eşdeğer gömülme he ya da temel derinliği Df |
| Emniyet faktörü F | k·PLe* çarpımının bölündüğü değer. Veri girişinin Genel bölümünde girilir |
| Temel tabanı üstünü kullanma | İşaretliyken temel tabanı üstündeki deneyler derinlik aralıklarına girmez |

k katsayısı abaktan okunur, **Elle** kutusu işaretlenirse elle girilir.
**Gömülme ve abak eğrisi** grafiği okunan k'yı abak eğrisi üstünde gösterir.

## Ekran

- **Derinlik aralıkları çizelgesi:** temel tabanının çevresindeki üç derinlik
  aralığı (Df − 3R ile Df − R, Df − R ile Df + R, Df + R ile Df + 3R), her
  aralığın sınırları, eşdeğer PL* değeri ve aralıktaki deney sayısı.
- **Sonuçlar:** eşdeğer net limit basınç PLe*, kullanılan k, sürşarj q0,
  sürşarjsız ve sürşarjlı emniyetli taşıma gücü.
- Derinlik profili derinlik aralıklarını ve temel tabanını çizer.

Kuyu ve temel derinliği ekranın üstündeki kuyu şeridinden seçilir.

## k katsayısı

k öntanımlı olarak Baguelin abağından okunur. **Elle** kutusu işaretlenirse k
elle girilir ve hesap bu değerle yapılır. Alan abaktan okunan değerle başlar.
Abak yine okunur, değeri uyarı panelinde "Taşıma gücü: k elle girildi"
uyarısında karşılaştırma için yazar. Elle k temel derinliği başına saklanır,
raporun girdi çizelgesinde ve k çizelgesinin açıklamasında belirtilir.

Baguelin abağında her zemin sınıfında eşdeğer net limit basınca göre ayrı
eğriler vardır, apsis gömülmenin temel genişliğine oranı D/B'dir. PLe* iki
eğrinin arasındaysa k basınçla doğrusal ara değerle bulunur. Çizelgeler ve
abaklar: k: Baguelin abağı. Değerleri projeden
bağımsız denemek için [Katsayılar](/yazilim/presiyometre/kilavuz/referans-katsayilar/) sayfası
kullanılabilir.

Dikdörtgen temelde k, şerit ile kare temel değerleri arasında B/L oranıyla
bulunur.

## Gömülme

k katsayısı temelin ne kadar gömülü olduğuyla büyür. Temel yük altında
göçerken altında bir zemin kaması oluşur. Kama yukarı ve yana doğru ilerlerken
temelin yanındaki zemini itmek zorundadır. Bu zemin kamayı sıkıştırır, göçmeye
direnir ve taşıma gücü artar.

Bu direnci yalnız **kalınlık** değil, temelin yanındaki zeminin **dayanımı** da
belirler. 2 m kalınlığında yumuşak bir dolgu, 2 m kalınlığında sağlam bir kil
kadar direnç göstermez. Gerçek derinlik Df yalnız kalınlığı ölçer. Program bu yüzden
öntanımlı olarak Df'yi değil, dayanımı da hesaba katan eşdeğer gömülme he'yi
abağa girer.

### Eşdeğer gömülme he

Eşdeğer gömülme, temel tabanının üstündeki zeminin taşıyıcı zeminin dayanımına
çevrilmiş kalınlığıdır (Ménard 1975, kural R5):

    he = (1 / PLe*) · ∫ PL*(z) dz      (z = 0'dan Df'ye)

Bağıntı bir alan eşitliğidir. Temel üstündeki zeminin PL* profilinin altındaki
alan, taşıyıcı zeminin dayanımına (PLe*) bölünür. Çıkan değer, aynı direnci
gösterecek taşıyıcı zemin kalınlığıdır.

Ayrık deneylerle integral, her deneyin net limit basıncının temsil ettiği
kalınlıkla çarpılıp toplanmasıdır. Program PL*(z)'yi deney noktaları arasında
doğrusal kabul eder, ilk deneyin üstünde ilk deneyin değerini yüzeye kadar
sürdürür.

**Örnek.** Kare temel, B = 2 m, Df = 2 m. Üstte 2 m kalınlığında PL* = 2 kg/cm²
yumuşak örtü var, temel PL* = 10 kg/cm² olan zemine oturuyor. Örtünün alanı
2 × 2 = 4, eşdeğer gömülme he = 4 / 10 = 0.4 m. Gerçek derinlik 2 m olduğu
hâlde örtü, taşıyıcı zemin cinsinden yalnız 0.4 m'lik bir gömülme sağlar.

![Üç durumda Df ile he](gorseller/gomulme-kesit.png)

*Aynı temel (B = 2 m, Df = 2 m) üç örtü altında. Sağdaki profillerde turuncu
çerçeve, örtünün PL\* alanına eşit alanı taşıyıcı zeminin dayanımıyla kaplayan
kalınlıktır, yani he.*

| Üstteki zemin | he ile Df |
|---|---|
| Taşıyıcı zeminden zayıf (yumuşak örtü) | he < Df |
| Taşıyıcı zeminle aynı | he = Df |
| Taşıyıcı zeminden sağlam (sert kabuk) | he > Df |

### Ménard'ın örneği

Ménard kural R5'i şu örnekle anlatır: pl = 16 bar olan kuma oturan bir temel
üç farklı örtüyle örtülü olsun: 8 m dolgu (pl = 2 bar), 2 m kumlu silt
(pl = 8 bar) ya da 50 cm stabilize (pl = 32 bar). Üçünde de örtünün kalınlığı
ile dayanımının çarpımı 16'dır, eşdeğer gömülme üçünde de 1 m'dir. Gerçek
derinlikler 8 m, 2 m ve 0.5 m olduğu hâlde abak açısından bu üç temel aynı
gömülmededir. Program bu örneği aynen yeniden üretir.

![Ménard'ın kural R5 örneği](gorseller/gomulme-menard-ornegi.png)

### Kaynaklardaki kabuller

| Kaynak | Tanım ve kullanım |
|---|---|
| Ménard 1975, *Sols Soils* 26, kural R5 | Bağıntı yukarıdaki gibidir. Gömülme temel çevresindeki en düşük zemin kotundan ölçülür. Beton döşeme (pl = 100 bar) ve geri dolgu (pl = 1 ile 4 bar) için ayrı değerler önerilir (madde 3.5.2). |
| Baguelin, Jézéquel ve Shields 1978 | Aynı kavram. Programın k abağıdır, apsisi gömülmenin B'ye oranıdır (Şekil 3-30 ile 3-33). |
| Fascicule 62 Titre V 1993, Frank 1999 | De = (1/ple*) · ∫ pl*(z) dz, alt sınır d ile üst sınır D arası. d çoğunlukla 0'dır. Taşıma gücüne güvenilemeyecek yüzey tabakası (bitkisel toprak, gevşek dolgu) d ile dışarıda bırakılır. |
| NF P94-261 2013 | Fascicule 62 ile aynı De tanımı. Taşıma gücü katsayısı kp, De/B ile sürekli artan bir bağıntıdan bulunur, belli bir gömülmeden sonra artış durur. |
| Briaud 1992, Clarke 1995 | Ménard yöntemi anlatılırken De kullanılır. Üstteki zeminin dayanımı taşıyıcı zemininkinden küçükse gerçek derinlikle hesap güvenli olmayan tarafta kalır. |
| Kayabaşı, Cengiz, Yıldız 2016, Şekil 5.1 | Baguelin abağının yeniden basımıdır. Bu basımda abağın apsisi Df/B diye adlandırılmıştır. |

Ménard yöntemini kuran ve sürdüren kaynakların hepsi abakta eşdeğer gömülmeyi
kullanır. Df, ancak üstteki zemin taşıyıcı zeminle aynı dayanımdaysa he'ye
eşittir.

### he ile Df arasındaki fark

**Abağa girilen gömülme** alanı iki seçenek verir:

- **Eşdeğer gömülme he** (öntanımlı). Kaynakların yöntemi.
- **Temel derinliği Df.** Yaygın Excel hesapları ve bazı örnek raporlar böyle yapar.
  Bu hesaplarla karşılaştırmak için kullanılır.

Seçim temel derinliği başınadır. **Gömülme ve abak eğrisi** satırı he'yi,
D/B oranını ve okunan abak eğrisini gösterir. Df seçiliyken de he bilgi
olarak yazar, iki seçenek arasında geçmek farkı gösterir.

![k abağı üzerinde iki kabul](gorseller/gomulme-k-abagi.png)

*Kil, taban altında PLe\* = 10 kg/cm², B = 2 m. Turuncu nokta yumuşak örtülü
temelin he ile, lacivert kare aynı temelin Df ile okunan k'sıdır.*

Farkın nedeni abağın biçimidir:

- **Eğri küçük gömülmede diktir.** D/B = 0.2 ile 1 arasında k 1.06'dan 1.74'e
  çıkar. Sığ temelde gömülmenin yanlış alınması k'yı en çok burada değiştirir.
- **Eğri büyük gömülmede yataylaşır.** Bu örnekte kare temelde D/B yaklaşık
  3.6'dan sonra k artık büyümez ve en büyük değerinde kalır. İki gömülme de bu
  yatay kesimdeyse k aynıdır.
- **Şerit temelde eğri daha yatıktır**, aynı gömülme farkı k'yı daha az
  değiştirir.

Aşağıdaki çizelge programın kendi hesabıdır: kil, taban altında
PL* = 10 kg/cm², B = 2 m, F = 3.

| Üstteki zemin | Temel | Df (m) | he (m) | k (he ile) | k (Df ile) | Df ile fark |
|---|---|---|---|---|---|---|
| Yumuşak örtü, PL* = 2 | Kare | 1 | 0.20 | 0.936 | 1.374 | +%47 |
| Yumuşak örtü, PL* = 2 | Kare | 2 | 0.40 | 1.061 | 1.735 | +%64 |
| Yumuşak örtü, PL* = 2 | Kare | 3 | 0.60 | 1.175 | 1.967 | +%67 |
| Yumuşak örtü, PL* = 2 | Şerit | 1 | 0.20 | 0.861 | 1.049 | +%22 |
| Yumuşak örtü, PL* = 2 | Şerit | 2 | 0.40 | 0.916 | 1.205 | +%32 |
| Yumuşak örtü, PL* = 2 | Şerit | 3 | 0.60 | 0.965 | 1.317 | +%36 |
| Taşıyıcıyla aynı, PL* = 10 | Kare, şerit | 1, 2, 3 | = Df | aynı | aynı | 0 |
| Sert kabuk, PL* = 20 | Kare | 1 | 2.00 | 1.735 | 1.374 | −%21 |
| Sert kabuk, PL* = 20 | Kare | 2 | 4.00 | 2.137 | 1.735 | −%19 |
| Sert kabuk, PL* = 20 | Kare | 3 | 6.00 | 2.436 | 1.967 | −%19 |
| Sert kabuk, PL* = 20 | Şerit | 1 | 2.00 | 1.205 | 1.049 | −%13 |
| Sert kabuk, PL* = 20 | Şerit | 2 | 4.00 | 1.413 | 1.205 | −%15 |
| Sert kabuk, PL* = 20 | Şerit | 3 | 6.00 | 1.598 | 1.317 | −%18 |

![Df ile okunan k'nın he ile okunana farkı](gorseller/gomulme-fark.png)

### Adım adım bir hesap

Kare temel B = L = 2 m, Df = 2 m, kil, F = 3. Üstte 2 m yumuşak örtü
(PL* = 2 kg/cm²), birim hacim ağırlık 1.8 g/cm³, yeraltı suyu temel tabanının
altında, taban altında PLe* = 10 kg/cm².

| Adım | he ile | Df ile |
|---|---|---|
| Sürşarj q0 | 1.8 × 2 × 0.1 = 0.36 kg/cm² | 0.36 kg/cm² |
| Abağa girilen gömülme | he = 0.4 m, he/B = 0.2 | Df = 2 m, Df/B = 1 |
| k | 1.061 | 1.735 |
| k · PLe* / F | 1.061 × 10 / 3 = 3.54 kg/cm² | 1.735 × 10 / 3 = 5.78 kg/cm² |
| Sürşarjlı emniyetli taşıma gücü | 0.36 + 3.54 = **3.90 kg/cm²** | 0.36 + 5.78 = **6.14 kg/cm²** |

Df ile hesap sürşarjlı emniyetli taşıma gücünü yüzde 57 fazla verir. Proje
yükü 3.90 ile 6.14 kg/cm² arasındaysa iki kabul ters sonuç verir: Df ile temel
yeterli, he ile yetersiz görünür.

Fark yalnız k'dadır. PLe*, sürşarj q0 ve oturma iki seçenekte aynıdır. Servis
basıncı taşıma gücü belirleyiciyse değişir, oturma belirleyiciyse değişmez.

Sonuçlar:

1. **Üstte yumuşak zemin varken Df ile hesap güvenli değildir.** Örtünün
   katkısı olduğundan büyük sayılır. Bu örneklerde k kare temelde yüzde 47 ile
   67, şerit temelde yüzde 22 ile 36 fazla çıkar.
2. **Homojen zeminde fark yoktur.**
3. **Üstte sert kabuk varken Df ile hesap tutucudur.** Kabuğun katkısı
   sayılmaz. Kabuk kurumayla, donla ya da kazıyla kaybedilebilecekse bu
   tutuculuk istenebilir.
4. **Fark sığ temelde büyük, derinde azalır.** k eğrisi küçük D/B'de diktir,
   büyük gömülmede yatay kesime ulaşır. İki gömülme de yatay kesimdeyse fark
   kalmaz.

### Uygulamada dikkat edilecekler

- **Gömülmeyi son zemin kotundan ölçün.** Temel bir kazının içinde yapılacaksa
  ve deneyler kazıdan önceki zemini temsil ediyorsa kazılacak zeminin katkısı
  sayılmamalıdır, yoksa he olduğundan büyük çıkar.
- **Güvenilmeyecek yüzey tabakası.** Programda Fascicule 62'deki d sınırı
  yoktur: temel tabanının üstündeki bütün deneyler he'ye girer. Bu tabakanın
  deneylerini çizelgeden silmek çözüm değildir, çünkü o zaman alttaki ilk
  deneyin değeri yüzeye kadar uzatılır ve he büyür. Böyle bir tabaka varsa he
  ile Df sonucunu karşılaştırıp mühendislik yargısıyla değerlendirin.
- **Temel tabanının üstünde deney yoksa** ilk deneyin değeri yüzeye kadar
  uzatılır ve "Taşıma gücü: temel tabanının üstünde deney yok" uyarısı verilir.
  Bu durumda he, taşıyıcı zeminin yüzeye kadar sürdüğü varsayımıyla
  bulunmuştur ve örtü zayıfsa iyimserdir.
- Ménard'ın beton döşeme ve geri dolgu için önerdiği ayrı pl değerleri
  programda uygulanmaz. Bu durumlarda örtünün değerini deney sonuçları
  çizelgesine kendiniz girin.

## El çözümü

Ekran başlığının yanındaki **El çözümü** düğmesi, kuyu şeridinde seçili kuyu
ve temel derinliği için hesabın bütün adımlarını ayrı bir pencerede gösterir.
Sayılar ekrandaki girdilerle programın kendi hesabından gelir, sonuç ekranla
aynıdır:

- Girdiler ve net limit basınçlar
- Derinlik aralıklarının sınırları, her aralığa giren deneyler, tabanda ya
  da tabanın üstünde kaldığı için kullanılmayan deneyler, aralık sınırındaki
  deneyler
- Her aralığın geometrik ortalaması ve PLe*
- Eşdeğer gömülme he nin yamuk integrali, satır satır
- k: eğrilerin basınçları ve geçiş oranı, eğrinin parametreleri ve ara
  değerleri, dikdörtgen temelde B/L ara değeri; elle girilen k da abak değeri
  karşılaştırma için
- q0, qu, sürşarjsız ve sürşarjlı qa, hesabın uyarıları

Okunan katsayılar abakta ve çizelgede de gösterilir:

- **Abak:** k abağı seçili zemin sınıfı için çizilir. Okunan k kırmızı noktadır, kesikli çizgiler eksen
  değerlerini gösterir. Basınç eğrileri arasında ara değer alındıysa komşu
  eğrilerin değerleri boş daire olarak görünür. Dikdörtgen
  temelde şerit ve kare abağının ikisi de işaretlidir. Elle girilen k elmasla
  gösterilir.
- **Çizelge:** k değer çizelgesinde kullanılan eğrilerin satırları açık mavi
  zeminde vurgulanır.

Pencere el çözümünü PDF sayfaları olarak gösterir. **PDF kaydet** ve
**Markdown kaydet** dosyayı yazar, **Markdown'ı kopyala** metni panoya alır.
Markdown'da formüller LaTeX'tir, vurgulu hücreler kalın yazılır. Markdown
kaydında grafikler dosyanın yanındaki `<dosya adı>_gorseller` klasörüne PNG
olarak yazılır ve Markdown onlara bağlanır. Panoya kopyalanan metinde
grafiklerin yerinde kısa not vardır. Deneme süresi bitmiş ya da süresi dolmuş
lisansta kaydetme kapalıdır. Oturma ekranındaki aynı düğme oturmanın el
çözümünü açar ([Oturma](/yazilim/presiyometre/kilavuz/hesap-oturma/#el-cozumu)).

## Yazılım ne hesaplar

Eşdeğer limit basınç PLe* ile emniyetli taşıma gücü bağıntıları
Formüller sayfasındadır, adımlar
Yöntem ve kaynaklar sayfasındadır.

## Uyarılar

| Uyarı | Anlamı |
|---|---|
| Taşıma gücü: eşdeğer limit basınç abak aralığı dışında | PLe* abağın kapsadığı aralığın dışında, k en yakın eğriden okundu. |
| Taşıma gücü: k elle girildi | Hesap elle girilen k ile yapıldı. Abaktan okunan değer karşılaştırma için yazar. |
| Taşıma gücü: aralık ortalaması çok sapıyor | Bir derinlik aralığının ortalaması PLe*'ten yüzde 30'dan fazla sapıyor. |
| Taşıma gücü: temel tabanının üstünde deney yok | he, ilk deneyin değeri yüzeye uzatılarak hesaplandı. |
