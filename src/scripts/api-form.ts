// Worker'a (/api/*) gönderilen formların ortak davranışı: deneme sürümü ve iletişim formu.
//
// Form öğesi şunları taşır:
//   data-api="true"      bu davranışı aç
//   data-msgs="{…}"      sonuç iletileri: tamam, eksik, dogrulama, hata
//   data-sending="…"     gönderilirken düğmede görünecek yazı
// ve içinde id'si "form-sonuc" olan, başta gizli bir <p role="status"> bulunur.
//
// Gönderim fetch ile yapılır, sonuç sayfada gösterilir. JavaScript kapalı ya da istek
// düz gönderilmişse Worker forma ?durum=… ile geri yönlendirir; o durumda da ileti gösterilir.

type Msgs = Record<'tamam' | 'eksik' | 'dogrulama' | 'hata', string>;
type Turnstile = { reset: () => void };

export function initApiForm(form: HTMLFormElement) {
  const out = form.querySelector<HTMLElement>('#form-sonuc');
  const msgs: Msgs = JSON.parse(form.dataset.msgs ?? '{}');
  const show = (durum: string) => {
    if (!out) return;
    const key = (durum in msgs ? durum : 'hata') as keyof Msgs;
    out.textContent = msgs[key];
    out.dataset.ok = String(key === 'tamam');
    out.hidden = false;
  };

  const durum = new URLSearchParams(location.search).get('durum');
  if (durum) show(durum);

  if (!form.dataset.api) return;
  const btn = form.querySelector<HTMLButtonElement>('button[type=submit]');
  const label = btn?.textContent ?? '';
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    if (btn) {
      btn.disabled = true;
      btn.textContent = form.dataset.sending ?? label;
    }
    let sonuc = 'hata';
    try {
      const r = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      sonuc = (await r.json()).durum ?? 'hata';
    } catch {
      sonuc = 'hata';
    }
    show(sonuc);
    if (sonuc === 'tamam') form.reset();
    // Turnstile belirteci tek kullanımlıktır; her denemeden sonra yenilenir.
    (window as unknown as { turnstile?: Turnstile }).turnstile?.reset();
    if (btn) {
      btn.disabled = false;
      btn.textContent = label;
    }
  });
}
