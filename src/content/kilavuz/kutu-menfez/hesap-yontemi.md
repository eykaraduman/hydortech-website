---
# Bu dosya scripts/kilavuz-aktar.mjs ile Kutu Menfez Statik yardımından üretilir. Elle değiştirmeyin.
title: "Hesap yöntemi"
order: 10
kimlik: "hesap-yontemi"
kaynak: "yardim.md # Hesap yöntemi"
---
## Model

Menfez, düğümleri eleman eksenlerinde olan iki boyutlu bir çerçevedir. Vuteli bölümler değişken kesitli elemanlardır. Taban, doğrusal ve iki yönlü düşey zemin yayları üzerine oturur. Tabanın zeminden ayrılması modellenmez. Yapıyı yatayda sol alt köşedeki tek bir mesnet tutar. Yükler dengeli olduğundan bu mesnedin tepkisi sıfırdır.

## Yükler

- **DL:** zati ağırlık.
- **EV:** düşey dolgu yükü, toprak-yapı etkileşim katsayısı F<sub>e</sub> ile.
- **EH:** yanal toprak itkisi. En büyük ve en küçük hali (EHmaks, EHmin) ayrı yük durumlarıdır.
- **LS:** hareketli yük sürşarjı, AASHTO eşdeğer dolgu yüksekliği h<sub>eq</sub> ile.
- **ES:** kaplama yükü. **WA:** gözlerin içindeki su.
- **LL:** hareketli yük. Tesir çizgisi yöntemiyle SAP2000'in Moving Load çözümüyle aynı biçimde bulunur.

## Kombinasyonlar

- **AASHTO:** STRENGTH_IA, IB, IC ve SERVICE_IA, IB, IC. Zarfları STRENGTH_ENVELOPE ve SERVICE_ENVELOPE.
- **TS500:** TS_1 = 1.4G + 1.6H + 1.6Q, TS_2 = 1.4G + 1.0EHmin + 1.4WA + 1.6LL, TS_3 = 0.9G + 1.6H + 1.6LS. Kullanım kombinasyonları TSK_1 ve TSK_2. Zarfları TS500_TASIMA ve TS500_KULLANIM.
- G = DL + EV, H = EH + ES, Q = LL + LS.
