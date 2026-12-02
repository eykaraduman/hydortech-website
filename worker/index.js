// HydorTech Worker: sitenin statik dosyalarını sunar, /api/* isteklerini karşılar.
//
// POST /api/deneme  Presiyometre deneme sürümü isteği. Başvuruyu doğrular (bal kabı,
//                   zorunlu alanlar, KVKK onayı, Cloudflare Turnstile) ve FORM_EPOSTA
//                   bağlamasıyla e-postayla iletir. "Yanıtla" başvuranın adresidir.
//
// İstek JSON yanıt bekliyorsa (Accept: application/json) JSON döner; düz form
// gönderiminde (JavaScript kapalı) sonuç sorgu dizesiyle forma geri yönlendirilir.
//
// Gerekenler (wrangler.jsonc ve Cloudflare paneli):
//   send_email bağlaması FORM_EPOSTA  (hedef: doğrulanmış adres)
//   gizli değişken TURNSTILE_SECRET   (Turnstile gizli anahtarı)
//   değişken FORM_GONDEREN            (ör. form@hydortech.com.tr; Email Routing açık alan adında)
//   değişken FORM_ALICI               (bağlamadaki doğrulanmış hedef adresle aynı)

import { EmailMessage } from 'cloudflare:email';
import { createMimeMessage, Mailbox } from 'mimetext';

const SINIR = { kisa: 200, uzun: 2000 };
const EPOSTA = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/deneme') {
      if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      return denemeIstegi(request, env);
    }
    if (url.pathname.startsWith('/api/')) return new Response('Not Found', { status: 404 });
    return env.ASSETS.fetch(request);
  },
};

async function denemeIstegi(request, env) {
  const json = (request.headers.get('Accept') ?? '').includes('application/json');
  let veri;
  try {
    veri = await request.formData();
  } catch {
    return sonuc(request, json, 400, 'gecersiz');
  }
  const al = (ad, sinir = SINIR.kisa) => String(veri.get(ad) ?? '').trim().slice(0, sinir);
  const dil = al('dil') === 'en' ? 'en' : 'tr';

  // Bal kabı: insanlar görmez, robotlar doldurur. Robota başarılı gibi görünür, e-posta gitmez.
  if (al('_gotcha')) return sonuc(request, json, 200, 'tamam', dil);

  const f = {
    ad: al('ad'),
    kurum: al('kurum'),
    eposta: al('eposta'),
    telefon: al('telefon'),
    isletimSistemi: al('isletim-sistemi'),
    kullanim: al('kullanim'),
    not: al('not', SINIR.uzun),
    kvkk: al('kvkk'),
  };
  if (!f.ad || !f.kurum || !EPOSTA.test(f.eposta) || !f.kvkk) return sonuc(request, json, 400, 'eksik', dil);

  if (!env.TURNSTILE_SECRET || !env.FORM_EPOSTA || !env.FORM_GONDEREN || !env.FORM_ALICI) return sonuc(request, json, 503, 'kapali', dil);

  const turnstile = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({
      secret: env.TURNSTILE_SECRET,
      response: al('cf-turnstile-response', 4096),
      remoteip: request.headers.get('CF-Connecting-IP') ?? '',
    }),
  }).then((r) => r.json()).catch(() => ({ success: false }));
  if (!turnstile.success) return sonuc(request, json, 403, 'dogrulama', dil);

  const zaman = new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' });
  const satirlar = [
    'Presiyometre deneme sürümü isteği',
    '',
    `Ad soyad:        ${f.ad}`,
    `Kurum / firma:   ${f.kurum}`,
    `E-posta:         ${f.eposta}`,
    `Telefon:         ${f.telefon || '-'}`,
    `İşletim sistemi: ${f.isletimSistemi || '-'}`,
    `Kullanım:        ${f.kullanim || '-'}`,
    `Sayfa dili:      ${dil === 'tr' ? 'Türkçe' : 'İngilizce'}`,
    `KVKK onayı:      verildi`,
    `Zaman:           ${zaman} (TSİ)`,
    `Ülke:            ${request.cf?.country ?? '-'}`,
    '',
    'Not:',
    f.not || '-',
    '',
    '--',
    'Bu ileti hydortech.com.tr deneme sürümü formundan gönderildi.',
    'Yanıtla dediğinizde başvurana yazarsınız.',
  ];

  try {
    const msg = createMimeMessage();
    msg.setSender({ name: 'HydorTech web sitesi', addr: env.FORM_GONDEREN });
    msg.setRecipient(env.FORM_ALICI);
    msg.setHeader('Reply-To', new Mailbox({ name: f.ad, addr: f.eposta }));
    msg.setSubject(`Presiyometre deneme isteği: ${f.ad} (${f.kurum})`);
    // Gövde Türkçe karakter içerir; 7bit beyanı yanlış olurdu.
    msg.addMessage({ contentType: 'text/plain', data: satirlar.join('\n'), encoding: '8bit' });
    await env.FORM_EPOSTA.send(new EmailMessage(env.FORM_GONDEREN, env.FORM_ALICI, msg.asRaw()));
  } catch (e) {
    console.error('deneme e-postası gönderilemedi', e);
    return sonuc(request, json, 502, 'gonderilemedi', dil);
  }
  return sonuc(request, json, 200, 'tamam', dil);
}

// Sonuç: JSON ya da forma geri yönlendirme (?durum=…#form-sonuc).
function sonuc(request, json, status, durum, dil = 'tr') {
  if (json) {
    return new Response(JSON.stringify({ ok: durum === 'tamam', durum }), {
      status,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  const yol = dil === 'en' ? '/en/software/presiyometre/trial/' : '/yazilim/presiyometre/deneme/';
  const hedef = new URL(`${yol}?durum=${durum}#form-sonuc`, request.url);
  return Response.redirect(hedef.toString(), 303);
}
