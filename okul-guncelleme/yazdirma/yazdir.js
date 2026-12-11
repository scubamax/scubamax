// Başarılı Beyinler – yazdırma: temiz çıktı alanı (#printArea), konu anlatımı yazdırma
'use strict';
(() => {
  const { $, $$, esc } = BB;
  let cleanup = null;

  // html: yazdırılacak içerik. opt: { landscape, margin, title, cls, urls (sonradan bırakılacak blob adresleri) }
  BB.printHTML = async (html, opt = {}) => {
    if (cleanup) cleanup();
    const area = document.createElement('div');
    area.id = 'printArea';
    area.className = 'print-area ' + (opt.cls || '');
    area.innerHTML = html;
    document.body.appendChild(area);
    const st = document.createElement('style');
    st.id = 'printPageRule';
    st.textContent = `@page { size: A4 ${opt.landscape ? 'landscape' : 'portrait'}; margin: ${opt.margin || '12mm'}; }`;
    document.head.appendChild(st);
    document.body.classList.add('printing');
    const oldTitle = document.title;
    if (opt.title) document.title = opt.title; // PDF olarak kaydedilirse dosya adı olur
    await Promise.all($$('img', area).map((im) => (im.complete ? null : new Promise((r) => { im.onload = r; im.onerror = r; }))));
    try { await document.fonts?.ready; } catch { /* yok */ }
    cleanup = () => {
      cleanup = null;
      area.remove();
      st.remove();
      document.body.classList.remove('printing');
      document.title = oldTitle;
      (opt.urls || []).forEach((u) => URL.revokeObjectURL(u));
    };
    const done = () => { window.removeEventListener('afterprint', done); setTimeout(() => cleanup?.(), 300); };
    window.addEventListener('afterprint', done);
    await new Promise((r) => setTimeout(r, 60));
    window.print();
  };

  // ------------------------------------------------------------ konu anlatımı yazdırma
  const PARTS = [
    ['ders', '📖 Konu anlatımı', (c) => c.lesson],
    ['sunum', '🖼️ Sunum (tüm slaytlar)', (c) => c.slides?.length],
    ['harita', '🗺️ Kavram haritası', (c) => c.conceptMap],
    ['kartlar', '🃏 Bilgi kartları', (c) => c.infoCards?.length],
  ];
  const md = (x) => BB.md(x || '', true);

  function topicHtml(t, sel, withAnswers) {
    const c = t.content;
    const s = BB.cat.subject(t.subjectId);
    const g = BB.cat.grade(t.gradeId);
    let h = `<header class="pa-head"><div><small>${esc(g?.name || '')} · ${esc(s?.name || '')}</small><h1>${esc(t.title)}</h1>${t.summary ? `<p>${esc(t.summary)}</p>` : ''}</div><div class="pa-name">Ad Soyad: ..............................<br>Tarih: ....../....../..........</div></header>`;
    if (sel.ders && c.lesson) {
      const L = c.lesson;
      h += `<section class="pa-sec"><h2>📖 Konu anlatımı</h2><p class="pa-lead">${md(L.intro)}</p>
        ${L.goals?.length ? `<h3>🎯 Bu derste neler öğreneceğiz?</h3><ul>${L.goals.map((x) => `<li>${md(x)}</li>`).join('')}</ul>` : ''}
        ${(L.sections || []).map((x) => `<h3>${esc(x.heading)}</h3>${BB.md(x.body)}${x.important ? `<div class="pa-box">⭐ <b>Önemli:</b> ${md(x.important)}</div>` : ''}`).join('')}
        ${L.examples?.length ? `<h3>✏️ Örnek çözümler</h3>${L.examples.map((x, i) => `<div class="pa-box"><b>Örnek ${i + 1}:</b> ${md(x.question)}<ol>${x.steps.map((y) => `<li>${md(y)}</li>`).join('')}</ol><div><b>Cevap:</b> ${md(x.answer)}</div></div>`).join('')}` : ''}
        ${L.dailyLife?.length ? `<h3>🏠 Günlük hayatta</h3><ul>${L.dailyLife.map((x) => `<li>${md(x)}</li>`).join('')}</ul>` : ''}
        ${L.summary?.length ? `<h3>📌 Özet</h3><ul>${L.summary.map((x) => `<li>${md(x)}</li>`).join('')}</ul>` : ''}
        ${L.selfCheck?.length ? `<h3>🤔 Kendini dene</h3><ol class="pa-qs">${L.selfCheck.map((x, i) => `<li>${md(x)}${withAnswers ? `<div class="pa-ans">Cevap: ${md(L.selfCheckAnswers?.[i])}</div>` : '<div class="pa-lines"></div>'}</li>`).join('')}</ol>` : ''}
      </section>`;
    }
    if (sel.sunum && c.slides?.length) {
      h += `<section class="pa-sec"><h2>🖼️ Sunum</h2><div class="pa-slides">${c.slides.map((x, i) => `<div class="pa-slide"><h3>${i + 1}. ${x.emoji ? esc(x.emoji) + ' ' : ''}${esc(x.title)}</h3><ul>${x.bullets.map((b) => `<li>${md(b)}</li>`).join('')}</ul></div>`).join('')}</div></section>`;
    }
    if (sel.harita && c.conceptMap) {
      const m = c.conceptMap;
      h += `<section class="pa-sec"><h2>🗺️ Kavram haritası</h2><div class="pa-map"><div class="pa-center">${esc(m.center)}</div><div class="pa-branches">${m.branches.map((b) => `<div class="pa-branch"><h4>${esc(b.label)}</h4><ul>${b.items.map((x) => `<li>${md(x)}</li>`).join('')}</ul></div>`).join('')}</div></div></section>`;
    }
    if (sel.kartlar && c.infoCards?.length) {
      h += `<section class="pa-sec"><h2>🃏 Bilgi kartları</h2><div class="pa-cards">${c.infoCards.map((x) => `<div class="pa-card"><b>${esc(x.emoji || '💡')} ${esc(x.front)}</b><span>${md(x.back)}</span></div>`).join('')}</div></section>`;
    }
    h += `<footer class="pa-foot">Başarılı Beyinler · ${esc(t.title)}</footer>`;
    return h;
  }

  BB.printTopic = (t, current) => {
    const c = t.content || {};
    const avail = PARTS.filter(([, , has]) => has(c));
    if (!avail.length) return window.print();
    const def = avail.some(([k]) => k === current) ? current : avail[0][0];
    const m = BB.modal(`<h3>🖨️ Konuyu yazdır</h3>
      <p class="muted small" style="margin-top:-4px">Yazdırmak istediğin bölümleri seç. Çıktı beyaz kâğıda uygun, sade bir düzende hazırlanır.</p>
      <div class="yz-opts">${avail.map(([k, l]) => `<label class="yz-opt"><input type="checkbox" name="part" value="${k}" ${k === def ? 'checked' : ''}> ${l}</label>`).join('')}
      ${c.lesson?.selfCheck?.length ? '<label class="yz-opt sub"><input type="checkbox" id="prAns"> “Kendini dene” cevaplarını da yazdır</label>' : ''}</div>
      <div class="actions"><button class="btn ghost" data-close>Vazgeç</button><button class="btn" data-go>🖨️ Yazdır</button></div>`);
    $('[data-go]', m).onclick = () => {
      const sel = {};
      $$('input[name=part]:checked', m).forEach((x) => (sel[x.value] = true));
      if (!Object.keys(sel).length) return BB.toast('En az bir bölüm seç', 'bad');
      const ans = !!$('#prAns', m)?.checked;
      BB.closeModal();
      BB.printHTML(topicHtml(t, sel, ans), { cls: 'pa-doc', title: t.title, margin: '14mm 14mm 16mm' });
    };
  };

  // sayfa listesi: "5-8, 12" -> [5,6,7,8,12]
  BB.parsePages = (txt, max) => {
    const out = new Set();
    for (const part of String(txt || '').split(/[,;\s]+/).filter(Boolean)) {
      const m = part.match(/^(\d+)(?:\s*[-–]\s*(\d+))?$/);
      if (!m) throw new Error(`“${part}” anlaşılamadı. Örnek: 5-8, 12`);
      let a = Number(m[1]);
      let b = m[2] ? Number(m[2]) : a;
      if (a > b) [a, b] = [b, a];
      if (a < 1 || b > max) throw new Error(`Sayfa numaraları 1 ile ${max} arasında olmalı`);
      for (let i = a; i <= b; i++) out.add(i);
    }
    if (!out.size) throw new Error('Sayfa numarası yaz. Örnek: 5-8, 12');
    return [...out].sort((x, y) => x - y);
  };
})();
