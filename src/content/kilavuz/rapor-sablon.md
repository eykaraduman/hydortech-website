---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Şablonlu rapor"
order: 41
kimlik: "rapor.sablon"
kaynak: "41-sablonlu-rapor.md"
---
## Ne işe yarar

**Şablonlu sonuç raporu** bir kurumun rapor biçimindedir: kapak, giriş, deney sonuçları,
temel boyutları, taşıma gücü ve oturma hesapları, sonuçlar ve EK-1 deney
logları. Raporun yazısı bir şablon dosyasındadır. Sayılar, çizelgeler ve
şekiller projeden gelir.

Rapor ekranında **Şablonlu sonuç raporu** seçilince **Şablon** bölümü açılır.

## Rapor alanları

Raporda değişen her değer bir alandır: proje adı, deney tarihleri, açılan
sondaj sayısı, raporu hazırlayan kişi gibi. **Rapor alanları** penceresi
şablondaki bütün alanları listeler.

- Kutu boşsa soluk yazılan öntanımlı değer basılır.
- **Projeden** alanların değeri projeden hesaplanır. Örneğin deney sayısı
  kuyulardaki deney sonuçlarından sayılır.
- **Şablondan** alanların öntanımlı değeri şablonda yazar. Örneğin kapaktaki
  kurum adı.
- Kutuya yazılan değer öntanımlının yerine basılır ve projeyle birlikte
  kaydedilir. Kutuyu boşaltınca öntanımlı değere dönülür.
- Rapora boş basılacak alan kırmızı yazıyla işaretlenir.

Projede yalnız deney yapılan kuyular varsa açılan bütün sondajların sayısını
ve toplam derinliğini elle girin.

### Projeden gelen alanlar

| Alan | Değeri |
|---|---|
| `proje.adi` | Veri girişindeki proje adı |
| `proje.adi-buyuk` | Proje adı, büyük harfle |
| `proje.isveren` | Veri girişindeki işveren |
| `proje.yer` | Veri girişindeki yer |
| `proje.hazirlayan` | Veri girişindeki hazırlayan birim |
| `kurum.adi` | Ayarlardaki kurum adı |
| `kurum.birimi` | Ayarlardaki kurum birimi |
| `rapor.tarih` | Raporun üretildiği gün |
| `deney.tarih-araligi` | Kuyuların deney tarihlerinin ilki ile sonu |
| `deney.kuyular` | Deney sonucu olan kuyuların adları |
| `deney.kuyu-sayisi` | Deney sonucu olan kuyu sayısı |
| `deney.sayisi` | Bütün kuyulardaki deney sayısı |
| `deney.en-derin` | En derin deney, m |
| `deney.litoloji` | Kuyuların litoloji alanları |
| `sondaj.sayisi` | Projedeki kuyu sayısı |
| `sondaj.toplam-derinlik` | Kuyuların en derin tabakası ya da deneyinin toplamı, m |
| `hesap.emniyet-faktoru` | Temellerin emniyet faktörü, farklıysa virgülle sıralı |
| `hesap.proje-yuku` | Temellerin proje yükü, kg/cm², farklıysa virgülle sıralı |
| `hesap.abak-zemini` | Temellerin abak zemin sınıfı, farklıysa virgülle sıralı |

## Şablonu düzenleme

**Şablonu düzenle** düğmesi şablon düzenleyiciyi açar. Solda şablonun
metni, sağda dört sekme var:

- **Sorunlar:** metin yazıldıkça denetlenir. Kapanmamış blok, tanımsız alan
  ve bilinmeyen çizelge, şekil ya da formül satırıyla listelenir. Soruna
  tıklayınca o satır seçilir.
- **Alanlar:** şablonun ve projenin alanları, yanında bu projedeki değeri.
  Tıklayınca `{{alan}}` imlecin yerine eklenir.
- **Yönergeler:** çizelgeler, şekiller, formüller ve sayfa sonu, ek, tanımlar
  gibi düzen yönergeleri. Tıklayınca yönerge imlecin yerine eklenir, çizelge
  ve şekil başlığını yazmanız yeter.
- **Önizleme:** rapor düzenleyicideki metinden, kaydetmeden üretilir (F5).

**Kaydet** (Ctrl+S) kopyayı yazar. Bundan sonra rapor bu kopyadan üretilir,
rapor ekranında **Önizle** ile yenileyin. Kopya kullanıcı klasöründe
`Presiyometre/sablonlar/` altındadır, bütün projelerde
geçerlidir. Kaydetmeden kapatırsanız sorulur.

**Programın şablonunu yükle** programla gelen şablonu düzenleyiciye getirir,
kaydedene kadar kopyanız değişmez. **Metin düzenleyicide aç** kopyayı kaydedip
sistemin metin düzenleyicisinde açar.

**Programın şablonuna dön** kopyayı siler. Rapor yeniden programla gelen
şablondan üretilir.

Şablonda hata varsa (kapanmamış blok, tanımsız alan, bilinmeyen çizelge)
düzenleyicinin Sorunlar sekmesinde ve Rapor alanları penceresinin üstünde
listelenir, raporda o satırın yerinde köşeli parantez içinde yazar.

## Şablonun söz dizimi

| Yazılış | Anlamı |
|---|---|
| `// açıklama` | Basılmaz |
| `@baslik {{proje.adi}} raporu` | Belgenin adı |
| `@alan anahtar \| Etiket \| öntanımlı değer` | Yeni alan tanımlar |
| `{{anahtar}}` | Alanın değeri |
| `# Başlık`, `## Alt başlık`, `### Ara başlık` | Başlıklar |
| Boş satırla ayrılmış satırlar | Paragraf |
| `- madde` | Madde işaretli liste |
| `?Paragraf`, `?- madde` | Alanlarından biri boşsa basılmaz |
| `[[tablo: ad \| Çizelge adı]]` | Çizelge |
| `[[sekil: ad \| Şekil adı]]` | Şekil |
| `[[formul: kimlik]]` | Formül |
| `[[sayfa-sonu]]` | Yeni sayfa |
| `[[ek: deney-loglari \| EK-1 PRESİYOMETRE DENEY LOGLARI]]` | Ek sayfası ve deney logları |
| `[[kapak]]` ... `[[/kapak]]` | Kapak sayfası, `---` satırı bölüm ayırır |
| `[[tanimlar]]` ... `[[/tanimlar]]` | Simge listesi, her satır `simge = anlam` |

### Çizelgeler

| Ad | İçeriği |
|---|---|
| `deney-sonuclari` | Kuyu, derinlik, limit basınç, net limit basınç, modül |
| `temel-boyutlari` | Kuyu, temel boyutları, temel derinliği |
| `tasima-gucu` | Kuyu, temel, k, yeraltı suyu, birim hacim ağırlık, taşıma güçleri |
| `oturma` | Kuyu, temel, şekil faktörleri, α, birim basınç başına oturmalar |
| `sonuc-ozeti` | Kuyu, temel, emniyetli taşıma güçleri, oturmalar |
| `temel-girdileri` | Kuyu, temel derinliği, abak zemin sınıfı, emniyet faktörü, proje yükü, zemin türü, oturma sınırı |
| `korelasyonlar` | Kuyu, derinlik, zemin, net limit basınç, modül, korelasyonla cu, φ', E ve qc |
| `sekil-faktorleri` | λd ve λc çizelgesi |
| `reolojik-katsayi` | Zeminlerde α çizelgesi |
| `reolojik-katsayi-kaya` | Kayada α çizelgesi |
| `zemin-kategorileri` | Ménard zemin kategorileri |

Limit basınç sütunu ham okumalı deneyden gelir. Deney sonucu elle girildiyse
çizgi yazar. Oturmalar net proje yükünün çarpanıdır (x P*): proje yükü
1 kg/cm² iken oturma, cm.

### Şekiller

| Ad | İçeriği |
|---|---|
| `k-abagi` | Temellerin zemin sınıflarının k abakları, her sınıf için |
| `esdeger-modul` | Eşdeğer modül dilimleri: E1, E2, E3/4/5, E6/7/8, E9/16 |
| `oturma-artis-orani` | Df/B oranına bağlı oturma artışı |
| `sekil-faktorleri` | λd ve λc grafiği |
| `reolojik-katsayi` | α grafiği |
| `derinlik-profilleri` | Her kuyunun PL* ve EM derinlik profili |

### Formüller

Formül kimlikleri formüller sayfasında yazar, örneğin
`tasima.emniyetli-tasima-gucu`, `tasima.esdeger-limit-basinc`,
`oturma.menard`, `oturma.deviatorik-modul`.
