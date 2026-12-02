// Markdown'daki formülleri derleme sırasında KaTeX ile dizer (Sätteri mdast eklentisi).
//   satır içi: $p_h = 0.1 \, H$      blok: $$ ... $$
// Tarayıcıda betik çalışmaz; sayfaya yalnız KaTeX'in CSS'i ve yazı tipleri gerekir
// (teknik yazı sayfası katex/dist/katex.min.css dosyasını içe aktarır).
// Formülde hata varsa derleme durmaz: KaTeX hatalı kısmı kırmızı gösterir, konsola uyarı düşer.
import katex from 'katex';

const dizgi = (tex, displayMode) =>
  katex.renderToString(tex, {
    displayMode,
    throwOnError: false,
    strict: 'ignore',
    output: 'html',
  });

export default {
  name: 'katex-math',
  math(node, ctx) {
    ctx.replaceNode(node, { type: 'html', value: `<div class="math-block">${dizgi(node.value, true)}</div>` });
  },
  inlineMath(node, ctx) {
    ctx.replaceNode(node, { type: 'html', value: dizgi(node.value, false) });
  },
};
