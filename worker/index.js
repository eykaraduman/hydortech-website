// HydorTech Worker: sitenin statik dosyalarını sunar, /api/* isteklerini karşılar.
//
// POST /api/deneme    Deneme sürümü isteği (formdaki "urun" alanı hangi program olduğunu söyler)
// POST /api/iletisim  İletişim formu
//
// Her form aynı yoldan geçer (formIstegi): bal kabı, zorunlu alanlar, KVKK onayı,
// Cloudflare Turnstile doğrulaması, sonra FORM_EPOSTA bağlamasıyla e-posta. "Yanıtla"
// formu dolduranın adresidir. İstek JSON yanıt bekliyorsa (Accept: application/json)
// JSON döner; düz form gönderiminde sonuç sorgu dizesiyle forma geri yönlendirilir.
//
// Gerekenler (wrangler.jsonc ve Cloudflare paneli):
//   send_email bağlaması FORM_EPOSTA  (hedef: doğrulanmış adres)
//   gizli değişken TURNSTILE_SECRET   (Turnstile gizli anahtarı)
//   değişken FORM_GONDEREN            (ör. form@hydortech.com.tr; Email Routing açık alan adında)
//   değişken FORM_ALICI               (bağlamadaki doğrulanmış hedef adresle aynı)

import { EmailMessage } from 'cloudflare:email';
import { createMimeMessage, Mailbox } from 'mimetext';

const SINIR = { kisa: 200, uzun: 5000 };
const EPOSTA = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Deneme sürümü istenebilen programlar: form alanı "urun" (sitedeki adres) → ad.
// Bilinmeyen ya da boş değer Presiyometre sayılır (eski sayfalardan gelen istekler).
const URUNLER = {
  presiyometre: 'Presiyometre',
  'kutu-menfez': 'Kutu Menfez Statik',
  'yatay-sondaj': 'Yatay Sondaj',
};
const urunYolu = (f) => (Object.hasOwn(URUNLER, f.urun ?? '') ? f.urun : 'presiyometre');
const urunAdi = (f) => URUNLER[urunYolu(f)];

// Form tanımları. alanlar: [form alanı adı, e-postadaki etiket, uzun mu]
// baslik, konu ve geri, form alanlarından (f) üretilir.
const FORMLAR = {
  '/api/deneme': {
    baslik: (f) => `${urunAdi(f)} deneme sürümü isteği`,
    alanlar: [
      ['urun', 'Program'],
      ['ad', 'Ad soyad'],
      ['kurum', 'Kurum / firma'],
      ['eposta', 'E-posta'],
      ['telefon', 'Telefon'],
      ['isletim-sistemi', 'İşletim sistemi'],
      ['kullanim', 'Kullanım'],
      ['not', 'Not', true],
    ],
    zorunlu: ['ad', 'kurum', 'eposta'],
    goster: (f) => ({ urun: urunAdi(f) }),
    konu: (f) => `${urunAdi(f)} deneme isteği: ${f.ad} (${f.kurum})`,
    geri: (f) => ({ tr: `/yazilim/${urunYolu(f)}/deneme/`, en: `/en/software/${urunYolu(f)}/trial/` }),
  },
  '/api/iletisim': {
    baslik: () => 'İletişim formu',
    alanlar: [
      ['ad', 'Ad soyad'],
      ['kurum', 'Kurum / firma'],
      ['eposta', 'E-posta'],
      ['konu', 'Konu'],
      ['mesaj', 'Mesaj', true],
    ],
    zorunlu: ['ad', 'eposta', 'mesaj'],
    konu: (f) => `İletişim formu: ${f.konu || 'Genel'} · ${f.ad}${f.kurum ? ` (${f.kurum})` : ''}`,
    geri: () => ({ tr: '/iletisim/', en: '/en/contact/' }),
  },
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const form = FORMLAR[url.pathname];
    if (form) {
      if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      return formIstegi(request, env, form);
    }
    if (url.pathname.startsWith('/api/')) return new Response('Not Found', { status: 404 });
    return env.ASSETS.fetch(request);
  },
};

async function formIstegi(request, env, form) {
  const json = (request.headers.get('Accept') ?? '').includes('application/json');
  let veri;
  try {
    veri = await request.formData();
  } catch {
    return sonuc(request, json, form.geri({}), 400, 'gecersiz');
  }
  const al = (ad, sinir = SINIR.kisa) => String(veri.get(ad) ?? '').trim().slice(0, sinir);
  const dil = al('dil') === 'en' ? 'en' : 'tr';
  const f = Object.fromEntries(form.alanlar.map(([ad, , uzun]) => [ad, al(ad, uzun ? SINIR.uzun : SINIR.kisa)]));
  const don = (status, durum) => sonuc(request, json, form.geri(f), status, durum, dil);

  // Bal kabı: insanlar görmez, robotlar doldurur. Robota başarılı gibi görünür, e-posta gitmez.
  if (al('_gotcha')) return don(200, 'tamam');

  const eksik = form.zorunlu.some((ad) => !f[ad]) || !EPOSTA.test(f.eposta) || !al('kvkk');
  if (eksik) return don(400, 'eksik');

  if (!env.TURNSTILE_SECRET || !env.FORM_EPOSTA || !env.FORM_GONDEREN || !env.FORM_ALICI) return don(503, 'kapali');

  const turnstile = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({
      secret: env.TURNSTILE_SECRET,
      response: al('cf-turnstile-response', 4096),
      remoteip: request.headers.get('CF-Connecting-IP') ?? '',
    }),
  })
    .then((r) => r.json())
    .catch(() => ({ success: false }));
  if (!turnstile.success) return don(403, 'dogrulama');

  // E-postada gösterilecek değerler (ör. ürün adresi yerine ürün adı)
  const gosterilen = { ...f, ...(form.goster?.(f) ?? {}) };
  const zaman = new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' });
  const kisa = form.alanlar.filter(([, , uzun]) => !uzun);
  const uzunlar = form.alanlar.filter(([, , uzun]) => uzun);
  const genislik = Math.max(...kisa.map(([, etiket]) => etiket.length), 'Sayfa dili'.length) + 2;
  const satir = (etiket, deger) => `${(etiket + ':').padEnd(genislik)}${deger || '-'}`;
  const satirlar = [
    form.baslik(f),
    '',
    ...kisa.map(([ad, etiket]) => satir(etiket, gosterilen[ad])),
    satir('Sayfa dili', dil === 'tr' ? 'Türkçe' : 'İngilizce'),
    satir('KVKK onayı', 'verildi'),
    satir('Zaman', `${zaman} (TSİ)`),
    satir('Ülke', request.cf?.country),
    ...uzunlar.flatMap(([ad, etiket]) => ['', `${etiket}:`, f[ad] || '-']),
    '',
    '--',
    'Bu ileti hydortech.com.tr web sitesindeki formdan gönderildi.',
    'Yanıtla dediğinizde formu dolduran kişiye yazarsınız.',
  ];

  try {
    const msg = createMimeMessage();
    msg.setSender({ name: 'HydorTech web sitesi', addr: env.FORM_GONDEREN });
    msg.setRecipient(env.FORM_ALICI);
    msg.setHeader('Reply-To', new Mailbox({ name: f.ad, addr: f.eposta }));
    msg.setSubject(form.konu(f));
    // Gövde Türkçe karakter içerir; 7bit beyanı yanlış olurdu.
    msg.addMessage({ contentType: 'text/plain', data: satirlar.join('\n'), encoding: '8bit' });
    await env.FORM_EPOSTA.send(new EmailMessage(env.FORM_GONDEREN, env.FORM_ALICI, msg.asRaw()));
  } catch (e) {
    console.error('form e-postası gönderilemedi', e);
    return don(502, 'gonderilemedi');
  }
  return don(200, 'tamam');
}

// Sonuç: JSON ya da forma geri yönlendirme (?durum=…#form-sonuc).
function sonuc(request, json, geri, status, durum, dil = 'tr') {
  if (json) {
    return new Response(JSON.stringify({ ok: durum === 'tamam', durum }), {
      status,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  const hedef = new URL(`${geri[dil]}?durum=${durum}#form-sonuc`, request.url);
  return Response.redirect(hedef.toString(), 303);
}
