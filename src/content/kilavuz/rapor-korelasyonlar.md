---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Korelasyonlar"
order: 42
kimlik: "rapor.korelasyonlar"
kaynak: "42-korelasyonlar.md"
---
## Ne işe yarar

**Korelasyonlar** ekranı net limit basınç PL* ve presiyometre modülü EM ile
zemin parametrelerini ampirik bağıntılarla bulur. Bulunan parametreler:

- drenajsız kayma dayanımı cu, kayma direnci açısı φ' ve K0,
- deformasyon, ödometrik ve kayma modülü, yatak katsayısı Ks,
- önkonsolidasyon basıncı, CPT koni direnci qc, SPT N.

Her bağıntının özgün yayını ve bağıntının okunduğu kitap sayfası ekranın
altında yazar.

Korelasyonlar ampiriktir ve dağılımları büyüktür. Değerler ön değerlendirme
içindir. Tasarımda laboratuvar ve öteki arazi deneyleriyle doğrulanmalıdır.

## Veri kaynağı

Ekranın üstünde veri kaynağı seçilir:

- **Seçili kuyunun deney sonuçları:** kuyu şeridinde seçili kuyunun deney
  sonuçları çizelgesi kullanılır. Yalnız PL* ve EM değeri girilmiş deneyler
  listelenir. Zemin sınıfı tabaka tanımından okunur (aşağıda). Aynı derinlikte
  ham okumalı deney varsa P0 ve Pf o deneyden alınır.
- **Elle girilen değerler:** korelasyon program verisine bağlı kalmaz.
  Çizelgeye derinlik, PL*, EM, P0, Pf ve zemin sınıfı girilir. **Satır ekle**
  ile satır açılır, Excel'den kopyalanan sütunlar **Ctrl+V** ya da **Panodan
  yapıştır** düğmesiyle yapıştırılır.
  EM, P0 ve Pf boş bırakılabilir. EM boşsa EM gerektiren bağıntılar (modüller,
  Ks, EM ile SPT N) o satırda hesaplanmaz.

**Kuyudan aktar** düğmesi seçili kuyunun deney satırlarını zemin sınıfı, P0 ve
Pf ile elle giriş çizelgesine kopyalar ve elle girişe geçer. Değerler orada
değiştirilebilir. Elle girilen satırlar ve seçenekler proje dosyasında saklanır.

Basınç, dayanım ve modüller kg/cm² cinsindendir, φ' derecedir.

## Kullanım

1. Veri kaynağını seçin. Kuyu verisinde kuyuyu üstteki kuyu şeridinden seçin.
2. **Deneyler** çizelgesi her deneyin cu ve φ' aralığını gösterir: aralık o
   büyüklüğü veren bağıntıların en küçük ve en büyük sonucudur. Bir satır
   seçin. Yandaki (dar pencerede alttaki) çizelge o deneyin bütün korelasyon
   değerlerini listeler: büyüklük, değer, birim ve bağıntının adı. Fare
   bağıntının adının üstüne gelince bağıntı görünür.
3. **Kum ve çakılda φ' için zemin durumu** Ménard bağıntısının b katsayısını
   seçer: doygun ve gevşek zeminde 1.8, ortalama 2.5, kuru ve sağlam zeminde
   3.5. Seçim yalnız φ' ve K0 değerini değiştirir. Kayma modülünün Poisson
   oranı ν yanındaki kutuya girilir.

Sayı kutuları nokta da virgül de kabul eder. İsteğe bağlı kutu (P0, Pf, su
içeriği) boş bırakılabilir. Sayı olmayan girdi kırmızı çerçeveyle ve
"Sayı girin" iletisiyle işaretlenir, değer değişmez.

Bir bağıntı o zemin sınıfına uygulanmıyorsa listede yer almaz. cu kil ve
siltte, φ' ve K0 kum ve çakılda, önkonsolidasyon basıncı kilde ve Pf
girilmişse hesaplanır.

**Limit basınç ve P0.** SPT N bağıntılarının bir kısmı limit basınç PL ile
yazılmıştır. P0 girilmişse PL = PL* + P0 alınır. Girilmemişse PL* kullanılır
ve satırın notunda bu yazar. Aradaki fark P0'dır, sığ deneyde küçüktür.

## Raporda

Korelasyonlar iki yoldan rapora girer:

- Rapor ekranında **Korelasyon raporu** türü ayrı bir rapor üretir: kuyu
  başına özet çizelgesi, her deneyin bütün korelasyon değerleri, kullanılan
  bağıntılar ve kaynakları.
- Sonuç raporunda **Korelasyonlar** seçeneği aynı özeti ve kaynakları ayrı bir
  bölüm olarak ekler.

Raporun veri kaynağı bu ekrandaki seçimdir. Kuyu verisi seçiliyse deney sonucu
olan bütün kuyular rapora girer, yalnız seçili kuyu değil. Elle girilen
değerler seçiliyse yalnız onlar girer. Şablonlu sonuç raporunda özet çizelgesi
`[[tablo: korelasyonlar | ...]]` yönergesiyle eklenir.

## SPT N60 değerinden presiyometre değerleri

SPT bağıntıları kaynaklarında N60 değerinden PL ve EM verir. Ekranın altındaki
bölümde N60, zemin sınıfı ve isteğe bağlı su içeriği w (%) girilir. Her
bağıntının verdiği PL ve EM listelenir. Su içeriği yalnız Kayabaşı 2012'nin
iki değişkenli bağıntısında kullanılır.

Deneyler çizelgesindeki SPT N değerleri aynı bağıntıların ters çözümüdür.

## Zemin sınıfı

Bağıntının seçimi zemin sınıfına bağlıdır. Kuyu verisinde sınıf deney
derinliğindeki zemin tabakasının tanımından okunur. Tanımdaki ana sözcük "-lı,
-li, -lu, -lü" ekini taşımayan zemin adıdır:

| Tanım | Sınıf |
|---|---|
| Kahverengi siltli KİL | Kil |
| Kumlu SİLT | Silt |
| Siltli KUM | Kum |
| Siltli kumlu ÇAKIL | Kum ve çakıl |
| Ayrışmış KİLTAŞI, MARN | Kaya |

Tabaka girilmemişse ya da tanım tanınmazsa kuyunun ana temelinin oturma zemin
türü kullanılır. Hangisinin kullanıldığı **Zemin kaynağı** sütununda yazar. Elle
girişte sınıf satırda seçilir.

## Bağıntılar ve kaynakları

Kitaplar:

- **Ameratunga** J., Sivakugan N., Das B.M. 2016. *Correlations of Soil and
  Rock Properties in Geotechnical Engineering*. Springer, bölüm 6.
- **Erol** A.O., Çekinmez Z. 2014. *Geoteknik Mühendisliğinde Saha
  Deneyleri*. Yüksel Proje Yayınları, Ankara, bölüm 3.6.
- **Verbrugge** J.-C., Schroeder C. 2018. *Geotechnical Correlations for
  Soils and Rocks*. ISTE ve Wiley, bölüm 4.3.4.
- **Kayabaşı** A., Cengiz O., Yıldız A. 2016. *Sığ Temellerde Presiyometre
  Deneyi*. TMMOB Jeoloji Mühendisleri Odası, bölüm VII (s. 77-86).

| Korelasyon | Bağıntı | Özgün kaynak | Kitap ve sayfa |
|---|---|---|---|
| Zemin davranışı | EM/PL* > 12 kil, 7 ile 12 arası kum, 7'den küçük gevşek ya da örselenmiş | Briaud 1992, Clarke 1995 | Erol, s. 179, Tablo 3.3 |
| Kıvam ve sıkılık | Kil: PL* < 200 kPa yumuşak, 200-400 orta katı, 400-800 katı, 800-1600 çok katı, > 1600 sert. Kum: < 500 kPa gevşek, 500-1500 orta sıkı, 1500-2500 sıkı, > 2500 çok sıkı | Briaud 1992 | Erol, s. 180, Tablo 3.4 ve 3.5 |
| Kıvam ve cu, Çizelge 7.2 | PL* 0-75 kPa çok yumuşak (cu < 20 kPa), 75-150 yumuşak, 150-350 orta, 350-800 katı, 800-1600 çok katı, > 1600 sert | Kitapta verilmemiş | Kayabaşı, s. 79, Çizelge 7.2 |
| Sıkılık ve N, Çizelge 7.1 | PL* 0-200 kPa çok gevşek (N 0-4), 200-500 gevşek, 500-1500 orta, 1500-2500 sıkı, > 2500 çok sıkı | Baguelin vd. 1978 | Kayabaşı, s. 77, Çizelge 7.1 |
| cu Amar 1991 | cu = PL*/βp, PL* < 300 kPa iken βp = 5.5, büyükse 10 | Amar vd. 1991 | Erol, s. 183, Bağıntı 3.14b |
| cu iki aralıklı | PL* < 300 kPa iken cu = PL*/5.5, büyükse cu = PL*/10 + 25 (kPa) | Baguelin vd. 1978 | Kayabaşı, s. 77-78, Bağıntı 7.1 ve 7.2 |
| cu Baguelin 1978 | cu/pa = 0.21·(PL*/pa)^0.75, pa = 100 kPa | Baguelin vd. 1978 | Erol, s. 183, Bağıntı 3.15 |
| cu Np | cu = PL*/Np, Np 5 ile 12 arası, ortalama 8.5 | Baguelin vd. 1978 | Kayabaşı, s. 78-79, Bağıntı 7.4 ve 7.5 |
| cu Amar-Jézéquel 1972 | cu (kPa) = 25 + PL*/10 | Amar, Jézéquel 1972 | Erol, s. 184, Bağıntı 3.16; Ameratunga, s. 171, Table 6.2 |
| cu Briaud 1992 | PL* = 7.5·cu | Briaud 1992, 2013 | Erol, s. 184, Bağıntı 3.18a; Ameratunga, s. 174, Table 6.5 |
| φ' Ménard 1957 | PL* (bar) = b·2^((φ' − 24)/4), b doygun gevşek 1.8, ortalama 2.5, kuru 3.5 | Ménard 1957 | Ameratunga, s. 172, Eq. 6.18; Erol, s. 186, Bağıntı 3.21; Verbrugge, s. 36, Eq. 4.62; Kayabaşı, s. 79-80, Bağıntı 7.7-7.9 |
| K0 Jaky | K0 = 1 − sin φ', φ' Ménard bağıntısından | Jaky 1944 | Kayabaşı, s. 83, Bağıntı 7.15 |
| E = EM/α | E = EM/α, ödometrik modül M aynı bağıntıyla | Baguelin vd. 1978, Amar vd. 1991 | Ameratunga, s. 168, Eq. 6.4 ve Table 6.1; Erol, s. 178 ve 186; Kayabaşı, s. 82, Bağıntı 7.10 |
| Eoed Calhoon 1970 | 1/mv = 4.5·EM | Calhoon 1970 | Kayabaşı, s. 84, Bağıntı 7.20 |
| GM Baguelin 1978 | GM = EM/(2·(1 + ν)) | Baguelin vd. 1978 | Kayabaşı, s. 85, Bağıntı 7.21 |
| Ks Erdoğan 1980 | Ks = 0.006·EM (Ks kg/cm³) | Erdoğan 1980 | Kayabaşı, s. 82, Bağıntı 7.11 |
| Pc ≈ Pf Mori-Tajima 1964 | Önkonsolidasyon basıncı akma basıncına yaklaşık eşittir | Mori, Tajima 1964 | Kayabaşı, s. 84-85, Şekil 7.3 |
| qc Van Wambeke 1982 | qc/PL: kil 3, silt 6, kum 9, sıkı kum ve çakıl 12 | Van Wambeke 1962, 1982 | Ameratunga, s. 174, Table 6.3; Erol, s. 181, Tablo 3.6; Kayabaşı, s. 82, Çizelge 7.4 |
| qc Briaud 2013 | qc = 9·PL* kumda, 5·PL* kilde | Briaud 2013 | Ameratunga, s. 174, Table 6.4 ve 6.5; Erol, s. 184, Bağıntı 3.18b |
| N Briaud 2013 | N = 0.021·PL* kumda, 0.020·PL* kilde (PL* kPa) | Briaud 2013 | Ameratunga, s. 174, Table 6.4 ve 6.5 |
| N Bustamante 1993 | N = 15·PL kil ve killi siltte, 20·PL kum ve çakılda (PL MPa) | Bustamante, Gianeselli 1993 | Ameratunga, s. 179, Table 6.10 |
| Cassan 1969 | PL = 0.028·N − 0.0021 (PL MPa) | Cassan 1969 | Kayabaşı, s. 86, Çizelge 7.5 |
| Hobbs-Dixon 1969 | PL = 0.021·N + 0.33 (PL MPa) | Hobbs, Dixon 1969 | Kayabaşı, s. 86, Çizelge 7.5 |
| Yağız 2008, PL | PL = 29.45·Ncor + 219.7 (PL kPa) | Yağız vd. 2008 | Kayabaşı, s. 86, Çizelge 7.5 |
| Yağız 2008, EM | EM = 388.67·N60 + 4554 (EM kPa) | Yağız vd. 2008 | Kayabaşı, s. 86, Çizelge 7.6 |
| Bozbey-Togrol 2009, PL | PL = 0.26·N60^0.57 kilde, 0.33·N60^0.51 kumda (PL MPa) | Bozbey, Togrol 2009 | Kayabaşı, s. 86, Çizelge 7.5 |
| Bozbey-Togrol 2009, EM | EM = 1.61·N60^0.71 kilde, 1.33·N60^0.77 kumda (EM MPa) | Bozbey, Togrol 2009 | Kayabaşı, s. 86, Çizelge 7.6 |
| Kayabaşı 2012, PL | PL = 0.0425·N60^1.2 (PL MPa) | Kayabaşı 2012 | Kayabaşı, s. 86, Çizelge 7.7 |
| Kayabaşı 2012, EM | EM = 0.285·N60^1.4 (EM MPa) | Kayabaşı 2012 | Kayabaşı, s. 86, Çizelge 7.7 |
| Kayabaşı 2012, EM ve w | EM = 1.24·N60^0.94 − 11.04·ln w + 37.9 (EM MPa, w %) | Kayabaşı 2012 | Kayabaşı, s. 86, Çizelge 7.7 |
| Barksdale 1986 | ln EM = 3.509 + 0.712·ln N60 (EM ksf) | Barksdale vd. 1986 | Kayabaşı, s. 86, Çizelge 7.6 |

## Notlar

- **α** reolojik katsayıdır, oturma hesabının kullandığı çizelgeden okunur.
  Kayada kuyunun oturma zemin türü kayaysa onun α değeri, değilse 1/2 alınır.
- **Np.** Kuramda Np = 1 + ln(Ep/(3·cu)). Ménard modülü elastik modülü küçük
  gösterdiği için bu bağıntıyla çözülen Np olağan killerde 4 dolayında kalır.
  Program kitabın önerdiği ortalama 8.5 değerini kullanır, notta Np 5 ile 12
  aralığına karşılık gelen cu aralığını yazar.
- **Pc ≈ Pf** bir abaktan okunan yaklaşık ilişkidir (log-log eksende 1:1'e
  yakın doğru). Kitap başka çalışmalarla desteklenmesi gerektiğini belirtir.
- **Birim düzeltmeleri.** Kayabaşı vd. 2016 Çizelge 7.5 ve 7.6'da birkaç bağıntının
  birimi sayıların büyüklüğüyle uyuşmaz. Cassan ile Hobbs-Dixon bağıntıları
  MPa, Yağız bağıntıları kPa ile tutarlıdır, program bunları kullanır.
- **Alınmayanlar.** Kayabaşı vd. 2016 Bölüm VII'deki şu bağıntılar eklenmedi:
  - örtük c bağıntısı 7.3: α çizelgesi belirsiz,
  - S0 ile KB bağıntısı 7.6: çarpım mı bölüm mü olduğu belirsiz,
  - Waschkowski 1976: N terimi basılmamış,
  - Kayabaşı 2012'nin su içeriği ve plastisite indisli iki PL ile bir EM
    bağıntısı: basıldığı biçimde sayısal olarak tutarsız,
  - Calhoon φ abağı: sayısal bağıntı yok.
- Briaud (1992) net limit basınç ile SPT N arasında güvenilir bir korelasyon
  bulunmadığını belirtir (Erol, s. 181, Şekil 3.15). SPT N değerlerini yalnız
  karşılaştırma için kullanın.
