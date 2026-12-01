---
# Bu dosya scripts/kilavuz-aktar.mjs ile Presiyometre yardımından üretilir. Elle değiştirmeyin.
title: "Bütün kuyuların özeti"
order: 32
kimlik: "hesap.ozet"
kaynak: "32-ozet.md"
---
## Ne işe yarar

Projedeki bütün kuyuların taşıma gücü, oturma ve servis basıncı sonuçlarını
tek çizelgede gösterir. Kuyular arasında karşılaştırma ve rapor öncesi denetim
içindir.

## Çizelge

Her satır bir kuyunun bir temel derinliğidir. Birden çok temel derinliği olan
kuyu birkaç satır alır, ana derinlik önce gelir.

| Sütun | İçerik |
|---|---|
| Kuyu | Kuyu adı |
| Df (m) | Temel derinliği |
| B x L (m) | Temel genişliği ve uzunluğu |
| Zemin | Temelin abak zemin sınıfı |
| q (kg/cm²) | Temelin proje yükü |
| PLe* | Eşdeğer net limit basınç, kg/cm² |
| k | Abaktan okunan taşıma gücü katsayısı |
| q0 | Sürşarj, kg/cm² |
| qa sürşarjsız, qa sürşarjlı | Emniyetli taşıma gücü, kg/cm² |
| Oturma (cm) | Proje yükü altında oturma |
| Titreşimli (cm) | Titreşimli oturma |
| Servis basıncı | Taşıma gücü ile oturma sınırının küçüğü, kg/cm² |
| Belirleyen | Servis basıncını belirleyen ölçüt: taşıma gücü ya da oturma |
| Uyarı | O satırın uyarıları |
| Hata | Hesaplanamayan satırın gerekçesi |

Sütunların açıklaması ekranda çizelgenin altında da yazar.

Değerler Veri girişi, Taşıma gücü ve Oturma bölümlerindeki girdilerle her
değişiklikte yeniden hesaplanır. Kuyunun ayrıntısı için kuyuyu kuyu şeridinden
seçip Taşıma gücü ya da Oturma ekranına geçin. Bütün projenin uyarıları durum
çubuğundaki rozetten açılan uyarı panelindedir.
