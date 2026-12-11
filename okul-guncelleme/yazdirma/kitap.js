// Başarılı Beyinler – e-kitap okuyucu (açık kitap gibi çift sayfa), kapaklar ve kitaplık
// Sayfaya yazı yazma, kalem, boya kalemi, silgi; notlar öğrenciye özel kaydedilir.
'use strict';
(() => {
  const { $, $$, esc } = BB;
  const COLORS = ['#1d4ed8', '#dc2626', '#15803d', '#111827'];
  const HL = ['#fde047', '#86efac', '#f9a8d4', '#7dd3fc'];
  const SIZES = { S: 0.014, M: 0.019, L: 0.027 };
  let pdfjs = null;
  async function loadPdfjs() {
    if (pdfjs) return pdfjs;
    pdfjs = await import('/vendor/pdfjs/pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = '/vendor/pdfjs/pdf.worker.min.mjs';
    return pdfjs;
  }
  const openDoc = async (id) => (await loadPdfjs()).getDocument({
    url: `/api/materyal/${id}`, disableAutoFetch: true, disableStream: true, rangeChunkSize: 262144,
    standardFontDataUrl: '/vendor/pdfjs/standard_fonts/',
  }).promise;
  const lastPageKey = (id) => 'bb_kitap_sayfa_' + (BB.me?.id || 'misafir') + '_' + id;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* yok */ } },
  };
  // kitap adını sadeleştir: "MEB Matematik 3. Sınıf Ders Kitabı 1" -> "Matematik Ders Kitabı 1"
  BB.bookTitle = (f) => f.name.replace(/^MEB\s+/i, '').replace(/\s*\d\.\s*Sınıf\s*/i, ' ').replace(/\s+/g, ' ').trim();

  // ---------------------------------------------------------------- kapaklar
  const coverQueue = [];
  let coverBusy = false;
  async function makeCover(f) {
    const doc = await openDoc(f.id);
    const pg = await doc.getPage(1);
    const vp = pg.getViewport({ scale: 360 / pg.getViewport({ scale: 1 }).width });
    const c = document.createElement('canvas');
    c.width = Math.round(vp.width);
    c.height = Math.round(vp.height);
    await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
    doc.destroy();
    const url = c.toDataURL('image/jpeg', 0.82);
    BB.api('/api/kapak/' + f.id, { method: 'PUT', body: { image: url } }).catch(() => {});
    return url;
  }
  async function pump() {
    if (coverBusy) return;
    coverBusy = true;
    while (coverQueue.length) {
      const [img, f] = coverQueue.shift();
      if (!img.isConnected) continue;
      try { img.src = await makeCover(f); img.classList.add('ok'); } catch { img.closest('.book')?.classList.add('nocover'); }
    }
    coverBusy = false;
  }
  BB.bindCovers = (root) => {
    $$('img[data-cover]', root).forEach((img) => {
      const f = (BB.materials || []).find((x) => x.id === img.dataset.cover);
      img.onload = () => img.classList.add('ok');
      img.onerror = () => { img.onerror = null; if (f) { coverQueue.push([img, f]); pump(); } };
      img.src = `/api/kapak/${img.dataset.cover}?v=${f?.mtime || 0}`;
    });
  };
  const SUBJECT_TINT = { blue: '#3b82f6', green: '#22c55e', orange: '#f97316', pink: '#ec4899', purple: '#8b5cf6', red: '#ef4444', teal: '#14b8a6', yellow: '#eab308' };
  BB.bookCard = (f) => {
    const s = f.subjectId ? BB.cat.subject(f.subjectId) : null;
    const last = Number(store.get(lastPageKey(f.id))) || 0;
    return `<a class="book" href="#/kitap/${f.id}" style="--tint:${SUBJECT_TINT[s?.color] || '#8b5cf6'}" title="${esc(f.name)}">
      <div class="cover"><img data-cover="${f.id}" alt=""><div class="ph"><span>${s?.icon || '📘'}</span><b>${esc(BB.bookTitle(f))}</b></div>${last > 1 ? `<span class="bm">🔖 s.${last}</span>` : ''}</div>
      <div class="bt"><b>${esc(BB.bookTitle(f))}</b><span>${s ? esc(s.name) : 'Kitap'}</span></div></a>`;
  };

  // ---------------------------------------------------------------- kitaplık
  BB.routes.kitaplar = async (app, args, q) => {
    const files = await BB.getMaterials(true);
    const books = files.filter((f) => f.kind === 'pdf');
    const grade = Number(q.get('sinif')) || BB.me?.gradeId || 0;
    const shown = books.filter((f) => !grade || f.gradeId === grade);
    const groups = new Map();
    for (const f of shown.sort((a, b) => a.name.localeCompare(b.name, 'tr'))) {
      const key = f.subjectId || 'diger-' + (f.gradeId || 0);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(f);
    }
    const order = [...groups.keys()].sort((a, b) => (BB.cat.subject(a)?.gradeId ?? 9) - (BB.cat.subject(b)?.gradeId ?? 9) || (BB.cat.subject(a)?.sort ?? 99) - (BB.cat.subject(b)?.sort ?? 99));
    app.innerHTML = `<div class="wrap">
      <div class="shelf-head"><div><span class="eyebrow">Kitaplığım</span><h1>Kitaplarım 📚</h1><p>Bir kitaba dokun, aç ve oku. İstediğin yere yazabilir, kalemle işaretleyebilirsin.</p></div>
        <div class="row">${[[0, 'Hepsi'], [2, '2. sınıf'], [3, '3. sınıf'], [4, '4. sınıf']].map(([g, l]) => `<a class="tab ${grade === g ? 'active' : ''}" href="#/kitaplar?sinif=${g}">${l}</a>`).join('')}</div></div>
      ${shown.length ? order.map((k) => { const s = BB.cat.subject(k); return `<section class="shelf"><h2>${s ? `${s.icon} ${esc(s.name)} <small>${s.gradeId}. sınıf</small>` : 'Diğer kitaplar'}</h2><div class="books">${groups.get(k).map(BB.bookCard).join('')}</div></section>`; }).join('')
        : `<div class="glass card empty"><img src="/assets/maskot.svg" alt=""><h3>Bu sınıf için henüz kitap yok</h3><p>Kitapların PDF dosyalarını <b>OKUL\\VERİ\\Materyaller\\${grade || 3}. Sınıf\\Ders adı</b> klasörüne koyduğunuzda burada kapaklarıyla görünür.</p></div>`}
      <p class="small muted" style="margin:26px 0 30px">Çalışma kâğıtları ve diğer dosyalar için <a href="#/materyaller" style="text-decoration:underline">Dosyalar</a> sayfasına bakabilirsiniz.</p>
    </div>`;
    BB.bindCovers(app);
  };

  // ---------------------------------------------------------------- okuyucu
  BB.routes.kitap = async (app, [fid], q) => {
    const files = await BB.getMaterials();
    const f = files.find((x) => x.id === fid && x.kind === 'pdf');
    if (!f) return BB.routes['404'](app);
    const s = f.subjectId ? BB.cat.subject(f.subjectId) : null;
    const T = (k, i, l) => `<button class="tool" data-tool="${k}" title="${l}" aria-label="${l}"><i>${i}</i><span>${l}</span></button>`;
    app.innerHTML = `<div class="kitap">
      <div class="kp-top">
        <a class="btn ghost small" href="#/kitaplar${f.gradeId ? '?sinif=' + f.gradeId : ''}">← Kitaplarım</a>
        <h1 title="${esc(f.name)}">${s ? s.icon + ' ' : '📖 '}${esc(BB.bookTitle(f))}</h1>
        <span class="kp-save" id="kpSave">✓ Kaydedildi</span>
      </div>
      <div class="kp-bar" role="toolbar" aria-label="Kitap araçları">
        <div class="kp-grp kp-tools">${T('gez', '👆', 'Oku')}${T('yazi', '✍️', 'Yaz')}${T('kalem', '🖊️', 'Kalem')}${T('fosfor', '🖍️', 'Boya')}${T('silgi', '🧽', 'Sil')}</div>
        <div class="kp-grp" id="kpColors"></div>
        <div class="kp-grp"><button class="tool" data-undo title="Geri al (Ctrl+Z)"><i>↶</i><span>Geri al</span></button><button class="tool" data-print title="Seçtiğin sayfaları yazdır (Ctrl+P)"><i>🖨️</i><span>Yazdır</span></button><button class="tool" data-more aria-expanded="false"><i>⚙️</i><span>Daha fazla</span></button></div>
      </div>
      <div class="kp-more" id="kpMore" hidden>
        <div class="kp-grp"><b class="small">Boyut</b>${Object.keys(SIZES).map((k) => `<button class="sz" data-size="${k}">${k === 'S' ? 'İnce' : k === 'M' ? 'Orta' : 'Kalın'}</button>`).join('')}</div>
        <div class="kp-grp"><b class="small">Görünüm</b><button class="sz" data-spread>📖 Çift sayfa</button><button class="sz" data-zoom="-1">− Küçült</button><button class="sz" data-zoom="0">Sığdır</button><button class="sz" data-zoom="1">+ Büyüt</button><button class="sz" data-full>⛶ Tam ekran</button></div>
        <div class="kp-grp"><button class="sz" data-thumbs>▦ Tüm sayfalar</button><select id="kpNoted" class="sz" aria-label="Notlu sayfalar"><option value="">📌 Notlu sayfalar</option></select><button class="sz" data-clear>🗑 Bu sayfaları temizle</button></div>
        <div class="small muted">${BB.me ? `Notlar <b>${esc(BB.me.avatar + ' ' + BB.me.name)}</b> için kaydediliyor.` : 'Misafir olarak yazıyorsun. <a href="#/panel" style="text-decoration:underline;font-weight:800">Profilini seç</a>, notların sana özel kaydedilsin.'}</div>
      </div>
      <div class="kp-thumbs" id="kpThumbs" hidden></div>
      <div class="kp-book">
        <button class="kp-turn prev" data-prev aria-label="Önceki sayfa">‹</button>
        <div class="kp-stage" id="kpStage"><div class="loading"><div class="spinner"></div>Kitap açılıyor…</div></div>
        <button class="kp-turn next" data-next aria-label="Sonraki sayfa">›</button>
      </div>
      <div class="kp-foot"><span id="kpPages">…</span><label class="small muted">Sayfaya git <input type="number" min="1" id="kpPage" aria-label="Sayfa numarası"></label></div>
    </div>`;

    let doc;
    try { doc = await openDoc(f.id); } catch (e) {
      $('#kpStage', app).innerHTML = `<div class="glass card">Kitap açılamadı: ${esc(e.message)}</div>`;
      return;
    }
    let notes = { pages: {} };
    try { notes = await BB.api('/api/notlar/' + f.id); } catch (e) { BB.toast('Notlar okunamadı: ' + e.message, 'bad'); }
    notes.pages ||= {};

    const N = doc.numPages;
    const state = { page: 1, zoom: 0, tool: 'yazi', color: COLORS[0], hl: HL[0], size: 'M', undo: [], spread: store.get('bb_kitap_cift') !== '0' };
    const stage = $('#kpStage', app);
    const saveEl = $('#kpSave', app);
    let saveTimer = null;
    const dirty = new Set();
    let surfaces = []; // açık sayfalar: { n, wrap, ink, texts, w, h, dpr }
    let renderTasks = [];
    let gen = 0;

    const twoUp = () => state.spread && stage.clientWidth >= 760;
    const spreadOf = (n) => {
      n = Math.min(N, Math.max(1, n));
      if (!twoUp() || n === 1) return [n];
      const left = n % 2 === 0 ? n : n - 1;
      return left + 1 <= N ? [left, left + 1] : [left];
    };
    const pageData = (n) => (notes.pages[n] ||= { texts: [], strokes: [] });
    const setSave = (txt, cls = '') => { saveEl.textContent = txt; saveEl.className = 'kp-save ' + cls; };
    async function saveNow() {
      clearTimeout(saveTimer);
      const list = [...dirty];
      dirty.clear();
      if (!list.length) return;
      setSave('Kaydediliyor…');
      let okAll = true;
      for (const n of list) {
        const d = pageData(n);
        try {
          await BB.api(`/api/notlar/${f.id}/${n}`, { method: 'PUT', body: { texts: d.texts.filter((t) => t.text.trim()), strokes: d.strokes }, keepalive: true });
        } catch (e) { okAll = false; dirty.add(n); BB.toast('Not kaydedilemedi: ' + e.message, 'bad'); }
      }
      setSave(okAll ? '✓ Kaydedildi' : 'Kaydedilemedi!', okAll ? 'ok' : 'bad');
      refreshNoted();
    }
    function changed(n) {
      dirty.add(n);
      setSave('Kaydediliyor…');
      clearTimeout(saveTimer);
      saveTimer = setTimeout(saveNow, 700);
    }
    function pushUndo(n) {
      state.undo.push({ page: n, data: JSON.stringify(pageData(n)) });
      if (state.undo.length > 80) state.undo.shift();
    }
    function refreshNoted() {
      const sel = $('#kpNoted', app);
      const list = Object.entries(notes.pages).filter(([, v]) => v.texts.some((t) => t.text.trim()) || v.strokes.length).map(([k]) => Number(k)).sort((a, b) => a - b);
      sel.innerHTML = `<option value="">📌 Notlu sayfalar (${list.length})</option>` + list.map((n) => `<option value="${n}">Sayfa ${n}</option>`).join('');
    }
    function colorsUi() {
      const hl = state.tool === 'fosfor';
      const list = hl ? HL : COLORS;
      const act = hl ? state.hl : state.color;
      const show = ['yazi', 'kalem', 'fosfor'].includes(state.tool);
      $('#kpColors', app).innerHTML = show ? list.map((c) => `<button class="sw ${c === act ? 'on' : ''}" data-color="${c}" style="background:${c}" aria-label="Renk"></button>`).join('') : '';
      $$('[data-color]', app).forEach((b) => (b.onclick = () => { if (hl) state.hl = b.dataset.color; else state.color = b.dataset.color; colorsUi(); }));
      $$('[data-size]', app).forEach((b) => b.classList.toggle('on', b.dataset.size === state.size));
      $('[data-spread]', app).classList.toggle('on', state.spread);
    }
    function setTool(t) {
      state.tool = t;
      $$('[data-tool]', app).forEach((b) => b.classList.toggle('on', b.dataset.tool === t));
      stage.dataset.tool = t;
      colorsUi();
    }

    function drawStroke(ctx, st, w, h) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = st.color;
      ctx.lineWidth = st.width * w;
      if (st.tool === 'fosfor') { ctx.globalAlpha = 0.38; ctx.globalCompositeOperation = 'multiply'; }
      ctx.beginPath();
      const p = st.points;
      ctx.moveTo(p[0][0] * w, p[0][1] * h);
      if (p.length === 1) ctx.lineTo(p[0][0] * w + 0.1, p[0][1] * h + 0.1);
      for (let i = 1; i < p.length; i++) ctx.lineTo(p[i][0] * w, p[i][1] * h);
      ctx.stroke();
      ctx.restore();
    }
    function redrawInk(sf) {
      const ctx = sf.ink.getContext('2d');
      ctx.setTransform(sf.dpr, 0, 0, sf.dpr, 0, 0);
      ctx.clearRect(0, 0, sf.w, sf.h);
      for (const st of pageData(sf.n).strokes) drawStroke(ctx, st, sf.w, sf.h);
    }

    function addBox(sf, t, focus) {
      const d = pageData(sf.n);
      const box = document.createElement('div');
      box.className = 'kbox';
      const ta = document.createElement('textarea');
      ta.value = t.text;
      ta.spellcheck = false;
      ta.setAttribute('aria-label', 'Kitaba yazı');
      const grip = document.createElement('span');
      grip.className = 'kgrip';
      grip.textContent = '⠿';
      grip.title = 'Taşı';
      const del = document.createElement('button');
      del.className = 'kdel';
      del.type = 'button';
      del.textContent = '✕';
      del.title = 'Yazıyı sil';
      box.append(grip, ta, del);
      const place = () => {
        box.style.left = t.x * sf.w + 'px';
        box.style.top = t.y * sf.h + 'px';
        box.style.width = t.w * sf.w + 'px';
        ta.style.fontSize = t.size * sf.w + 'px';
        ta.style.color = t.color;
        ta.style.height = 'auto';
        ta.style.height = ta.scrollHeight + 'px';
      };
      sf.texts.appendChild(box);
      place();
      const remove = () => { d.texts.splice(d.texts.indexOf(t), 1); box.remove(); changed(sf.n); };
      let snap = null;
      ta.onfocus = () => { snap = JSON.stringify(d); };
      ta.oninput = () => { t.text = ta.value; ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; changed(sf.n); };
      ta.onblur = () => {
        if (snap && snap !== JSON.stringify(d)) state.undo.push({ page: sf.n, data: snap });
        if (!t.text.trim() && box.isConnected) remove();
      };
      ta.onpointerdown = (e) => {
        if (state.tool === 'silgi') { e.preventDefault(); pushUndo(sf.n); remove(); }
        e.stopPropagation();
      };
      del.onpointerdown = (e) => e.stopPropagation();
      del.onclick = () => { pushUndo(sf.n); remove(); };
      grip.onpointerdown = (e) => {
        e.preventDefault();
        e.stopPropagation();
        pushUndo(sf.n);
        grip.setPointerCapture(e.pointerId);
        const sx = e.clientX;
        const sy = e.clientY;
        const ox = t.x;
        const oy = t.y;
        grip.onpointermove = (ev) => { t.x = Math.min(1, Math.max(0, ox + (ev.clientX - sx) / sf.w)); t.y = Math.min(1, Math.max(0, oy + (ev.clientY - sy) / sf.h)); place(); };
        grip.onpointerup = () => { grip.onpointermove = null; grip.onpointerup = null; changed(sf.n); };
      };
      new ResizeObserver(() => {
        if (!box.isConnected) return;
        const w = box.offsetWidth / sf.w;
        if (Math.abs(w - t.w) > 0.002) { t.w = Math.min(1, Math.max(0.03, w)); changed(sf.n); }
      }).observe(box);
      if (focus) { ta.focus(); setTimeout(() => { if (document.activeElement !== ta && box.isConnected) ta.focus(); }, 0); }
    }

    function bindSurface(sf) {
      const { wrap, ink } = sf;
      const rel = (e) => { const r = wrap.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
      wrap.onpointerdown = (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        const [x, y] = rel(e);
        if (state.tool === 'yazi') {
          e.preventDefault();
          pushUndo(sf.n);
          const t = { x: Math.max(0, x - 0.004), y: Math.max(0, y - SIZES[state.size] * (sf.w / sf.h) * 0.75), w: 0.3, text: '', color: state.color, size: SIZES[state.size] };
          pageData(sf.n).texts.push(t);
          addBox(sf, t, true);
          return;
        }
        if (state.tool === 'kalem' || state.tool === 'fosfor') {
          e.preventDefault();
          pushUndo(sf.n);
          const hl = state.tool === 'fosfor';
          const st = { tool: state.tool, color: hl ? state.hl : state.color, width: hl ? SIZES[state.size] * 1.1 : SIZES[state.size] * 0.22, points: [[x, y]] };
          pageData(sf.n).strokes.push(st);
          ink.setPointerCapture?.(e.pointerId);
          const move = (ev) => { for (const ce of ev.getCoalescedEvents ? ev.getCoalescedEvents() : [ev]) st.points.push(rel(ce)); redrawInk(sf); };
          const up = () => { wrap.removeEventListener('pointermove', move); wrap.removeEventListener('pointerup', up); wrap.removeEventListener('pointercancel', up); changed(sf.n); };
          wrap.addEventListener('pointermove', move);
          wrap.addEventListener('pointerup', up);
          wrap.addEventListener('pointercancel', up);
          redrawInk(sf);
          return;
        }
        if (state.tool === 'silgi') {
          e.preventDefault();
          pushUndo(sf.n);
          let removed = false;
          const erase = (ev) => {
            const [ex, ey] = rel(ev);
            const d = pageData(sf.n);
            const before = d.strokes.length;
            d.strokes = d.strokes.filter((st) => !st.points.some(([px, py]) => Math.hypot(px - ex, (py - ey) * (sf.h / sf.w)) < 0.012 + st.width / 2));
            if (d.strokes.length !== before) { removed = true; redrawInk(sf); }
          };
          erase(e);
          const up = () => { wrap.removeEventListener('pointermove', erase); wrap.removeEventListener('pointerup', up); if (removed) changed(sf.n); else state.undo.pop(); };
          wrap.addEventListener('pointermove', erase);
          wrap.addEventListener('pointerup', up);
        }
      };
    }

    async function show(n, anim) {
      const pages = spreadOf(n);
      const my = ++gen;
      if (dirty.size) saveNow();
      state.page = pages[0];
      store.set(lastPageKey(f.id), pages[0]);
      $('#kpPage', app).value = pages[0];
      $('#kpPages', app).textContent = `Sayfa ${pages.join('–')} / ${N}`;
      renderTasks.forEach((t) => t.cancel());
      renderTasks = [];
      const objs = await Promise.all(pages.map((p) => doc.getPage(p)));
      if (my !== gen) return;
      const bases = objs.map((p) => p.getViewport({ scale: 1 }));
      const availW = Math.max(280, stage.clientWidth - 4) / pages.length;
      const availH = Math.max(360, window.innerHeight - stage.getBoundingClientRect().top - 70);
      const fit = Math.min(...bases.map((b) => Math.min(availW / b.width, availH / b.height)));
      const scale = fit * (state.zoom || 1);
      const dpr = Math.min(2.5, window.devicePixelRatio || 1);
      const book = document.createElement('div');
      book.className = 'kp-spread' + (pages.length === 2 ? ' two' : pages[0] === 1 ? ' cover' : '');
      const made = objs.map((page, i) => {
        const vp = page.getViewport({ scale });
        const wrap = document.createElement('div');
        wrap.className = 'kp-page' + (pages.length === 2 ? (i ? ' right' : ' left') : '');
        wrap.style.width = vp.width + 'px';
        wrap.style.height = vp.height + 'px';
        const pc = document.createElement('canvas');
        pc.width = Math.floor(vp.width * dpr);
        pc.height = Math.floor(vp.height * dpr);
        const ink = document.createElement('canvas');
        ink.width = pc.width;
        ink.height = pc.height;
        const texts = document.createElement('div');
        texts.className = 'kp-texts';
        const num = document.createElement('span');
        num.className = 'kp-num';
        num.textContent = pages[i];
        wrap.append(pc, ink, texts, num);
        book.appendChild(wrap);
        const task = page.render({ canvasContext: pc.getContext('2d'), viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null });
        renderTasks.push(task);
        return { sf: { n: pages[i], wrap, ink, texts, w: vp.width, h: vp.height, dpr }, task };
      });
      try { await Promise.all(made.map((m) => m.task.promise)); } catch (e) { if (e?.name === 'RenderingCancelledException') return; throw e; }
      if (my !== gen) return;
      if (anim) book.classList.add(anim);
      stage.innerHTML = '';
      stage.appendChild(book);
      surfaces = made.map((m) => m.sf);
      for (const sf of surfaces) { redrawInk(sf); for (const t of pageData(sf.n).texts) addBox(sf, t, false); bindSurface(sf); }
      $$('.kp-th', app).forEach((x) => x.classList.toggle('on', pages.includes(Number(x.dataset.p))));
      $('[data-prev]', app).disabled = pages[0] <= 1;
      $('[data-next]', app).disabled = pages[pages.length - 1] >= N;
      // bir sonraki sayfaları önceden hazırla
      const nx = pages[pages.length - 1] + 1;
      if (nx <= N) doc.getPage(nx).catch(() => {});
    }
    // ---------- yazdırma: açık sayfalar veya seçilen sayfa aralığı
    function wrapLines(ctx, text, maxW) {
      const out = [];
      for (const para of String(text).split('\n')) {
        let line = '';
        for (const word of para.split(/(\s+)/)) {
          if (!word) continue;
          if (ctx.measureText(line + word).width <= maxW) { line += word; continue; }
          if (!word.trim()) { out.push(line); line = ''; continue; }
          if (line.trim()) { out.push(line.trimEnd()); line = ''; }
          if (ctx.measureText(word).width <= maxW) { line = word; continue; }
          // tek kelime satıra sığmıyor: harf harf böl
          for (const ch of word) { if (line && ctx.measureText(line + ch).width > maxW) { out.push(line); line = ''; } line += ch; }
        }
        out.push(line);
      }
      return out;
    }
    async function pageImage(n, targetW, withNotes) {
      const page = await doc.getPage(n);
      const base = page.getViewport({ scale: 1 });
      const vp = page.getViewport({ scale: targetW / base.width });
      const c = document.createElement('canvas');
      c.width = Math.round(vp.width);
      c.height = Math.round(vp.height);
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, c.width, c.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      const d = notes.pages[n];
      if (withNotes && d) {
        const w = c.width;
        const h = c.height;
        for (const st of d.strokes || []) if (st.points?.length) drawStroke(ctx, st, w, h);
        for (const t of d.texts || []) {
          if (!t.text?.trim()) continue;
          const fs = t.size * w;
          ctx.save();
          ctx.font = `700 ${fs}px Nunito, 'Segoe UI', sans-serif`;
          ctx.fillStyle = t.color || '#111827';
          ctx.textBaseline = 'top';
          const pad = 0.004 * w;
          const lh = fs * 1.25;
          wrapLines(ctx, t.text, Math.max(10, t.w * w - pad * 2)).forEach((ln, i) => ctx.fillText(ln, t.x * w + pad, t.y * h + pad * 0.5 + i * lh + (lh - fs) / 2));
          ctx.restore();
        }
      }
      const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.92));
      c.width = c.height = 0;
      return URL.createObjectURL(blob);
    }
    function openPrint() {
      if (dirty.size) saveNow();
      const open = spreadOf(state.page);
      const openTxt = open.length > 1 ? `${open[0]}–${open[1]}` : String(open[0]);
      const anyNotes = Object.values(notes.pages).some((v) => v.texts?.some((t) => t.text?.trim()) || v.strokes?.length);
      const MAX = 60;
      const m = BB.modal(`<h3>🖨️ Sayfa yazdır</h3>
        <p class="muted small" style="margin-top:-4px">Kitabın tamamını değil, yalnızca istediğin sayfaları yazdırırsın.</p>
        <div class="yz-opts">
          <label class="yz-opt"><input type="radio" name="prWhich" value="open" checked> <span>Şu an açık ${open.length > 1 ? 'sayfalar' : 'sayfa'} <b>(s.&nbsp;${openTxt})</b></span></label>
          <label class="yz-opt"><input type="radio" name="prWhich" value="range"> Sayfa seç: <input type="text" id="prRange" class="yz-range" placeholder="örn. 5-8, 12" inputmode="numeric" aria-label="Yazdırılacak sayfalar"></label>
          <div class="small muted" style="margin:-4px 0 4px 30px">Kitapta ${N} sayfa var. Aralık için tire (5-8), ayrı sayfalar için virgül (3, 7) kullan. En fazla ${MAX} sayfa.</div>
          <b class="small" style="margin-top:6px">Kâğıt düzeni</b>
          <label class="yz-opt"><input type="radio" name="prLay" value="1" ${open.length > 1 ? '' : 'checked'}> Her kâğıda 1 sayfa (dikey, büyük)</label>
          <label class="yz-opt"><input type="radio" name="prLay" value="2" ${open.length > 1 ? 'checked' : ''}> Her kâğıda 2 sayfa yan yana (yatay, açık kitap gibi)</label>
          <label class="yz-opt" style="margin-top:6px"><input type="checkbox" id="prNotes" ${anyNotes ? 'checked' : ''}> Yazdığım yazılar ve çizimlerle birlikte</label>
        </div>
        <div class="yz-status small muted" id="prStatus" aria-live="polite"></div>
        <div class="actions"><button class="btn ghost" data-close>Vazgeç</button><button class="btn" data-go>🖨️ Yazdır</button></div>`);
      const rangeIn = $('#prRange', m);
      rangeIn.onfocus = () => { $('input[value=range]', m).checked = true; };
      rangeIn.onkeydown = (e) => { if (e.key === 'Enter') $('[data-go]', m).click(); };
      $('[data-go]', m).onclick = async (e) => {
        const btn = e.currentTarget;
        const status = $('#prStatus', m);
        let list;
        try {
          list = $('input[name=prWhich]:checked', m).value === 'open' ? open : BB.parsePages(rangeIn.value, N);
          if (list.length > MAX) throw new Error(`Tek seferde en fazla ${MAX} sayfa yazdırabilirsin (${list.length} seçtin)`);
        } catch (err) { status.textContent = err.message; status.className = 'yz-status small bad'; rangeIn.focus(); return; }
        const two = $('input[name=prLay]:checked', m).value === '2';
        const withNotes = $('#prNotes', m).checked;
        btn.disabled = true;
        status.className = 'yz-status small muted';
        const urls = [];
        try {
          if (withNotes) { try { await document.fonts?.load("700 20px Nunito"); } catch { /* yok */ } }
          for (let i = 0; i < list.length; i++) {
            status.textContent = `Sayfalar hazırlanıyor… ${i + 1} / ${list.length}`;
            urls.push(await pageImage(list[i], two ? 1150 : 1650, withNotes));
          }
        } catch (err) {
          urls.forEach((u) => URL.revokeObjectURL(u));
          status.textContent = 'Sayfalar hazırlanamadı: ' + err.message;
          status.className = 'yz-status small bad';
          btn.disabled = false;
          return;
        }
        const title = BB.bookTitle(f);
        const cap = (n) => `<span class="pb-cap">${esc(title)} · s. ${n}</span>`;
        const img = (i) => `<figure><img src="${urls[i]}" alt="Sayfa ${list[i]}">${cap(list[i])}</figure>`;
        const sheets = [];
        if (two) {
          // açık kitap düzeni: çift sayfa solda, tek sayfa sağda; ardışık değilse ayrı kâğıt
          for (let i = 0; i < list.length; i++) {
            if (i + 1 < list.length && list[i + 1] === list[i] + 1 && list[i] % 2 === 0) { sheets.push(img(i) + img(i + 1)); i++; } else sheets.push(img(i));
          }
        } else for (let i = 0; i < list.length; i++) sheets.push(img(i));
        BB.closeModal();
        const pagesTxt = list.length > 1 ? `s${list[0]}-${list[list.length - 1]}` : `s${list[0]}`;
        BB.printHTML(`<div class="pa-book ${two ? 'two' : 'one'}">${sheets.map((x) => `<div class="pb-sheet">${x}</div>`).join('')}</div>`, { landscape: two, margin: '7mm', urls, title: `${title} ${pagesTxt}` });
      };
    }
    $('[data-print]', app).onclick = openPrint;

    const next = () => { const p = spreadOf(state.page); if (p[p.length - 1] < N) show(p[p.length - 1] + 1, 'turn-next'); };
    const prev = () => { if (state.page > 1) show(state.page - 1, 'turn-prev'); };

    // ---------- araç çubuğu
    $$('[data-tool]', app).forEach((b) => (b.onclick = () => setTool(b.dataset.tool)));
    $$('[data-size]', app).forEach((b) => (b.onclick = () => { state.size = b.dataset.size; colorsUi(); }));
    $('[data-prev]', app).onclick = prev;
    $('[data-next]', app).onclick = next;
    $('#kpPage', app).onchange = (e) => show(Number(e.target.value));
    $('#kpNoted', app).onchange = (e) => { if (e.target.value) show(Number(e.target.value)); };
    const more = $('#kpMore', app);
    $('[data-more]', app).onclick = (e) => { more.hidden = !more.hidden; e.currentTarget.setAttribute('aria-expanded', String(!more.hidden)); e.currentTarget.classList.toggle('on', !more.hidden); };
    $('[data-spread]', app).onclick = () => { state.spread = !state.spread; store.set('bb_kitap_cift', state.spread ? '1' : '0'); colorsUi(); show(state.page); };
    $$('[data-zoom]', app).forEach((b) => (b.onclick = () => {
      const z = Number(b.dataset.zoom);
      state.zoom = z === 0 ? 0 : Math.min(3, Math.max(0.5, (state.zoom || 1) + z * 0.25));
      show(state.page);
    }));
    $('[data-undo]', app).onclick = () => {
      const u = state.undo.pop();
      if (!u) return BB.toast('Geri alınacak bir şey yok');
      notes.pages[u.page] = JSON.parse(u.data);
      changed(u.page);
      show(u.page);
    };
    const thumbs = $('#kpThumbs', app);
    $('[data-thumbs]', app).onclick = () => {
      thumbs.hidden = !thumbs.hidden;
      if (thumbs.hidden || thumbs.dataset.ready) return;
      thumbs.dataset.ready = '1';
      thumbs.innerHTML = Array.from({ length: N }, (_, i) => `<button class="kp-th" data-p="${i + 1}"><canvas></canvas><span>${i + 1}</span></button>`).join('');
      const io = new IntersectionObserver((ents) => ents.forEach(async (en) => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        const pg = await doc.getPage(Number(en.target.dataset.p));
        const vp = pg.getViewport({ scale: 100 / pg.getViewport({ scale: 1 }).width });
        const c = $('canvas', en.target);
        c.width = vp.width; c.height = vp.height;
        pg.render({ canvasContext: c.getContext('2d'), viewport: vp });
      }), { root: thumbs });
      $$('.kp-th', thumbs).forEach((b) => { io.observe(b); b.onclick = () => show(Number(b.dataset.p)); });
      $$('.kp-th', thumbs).forEach((x) => x.classList.toggle('on', spreadOf(state.page).includes(Number(x.dataset.p))));
    };
    const kRoot = $('.kitap', app);
    $('[data-full]', app).onclick = () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else kRoot.requestFullscreen?.().catch(() => BB.toast('Tam ekran açılamadı'));
    };
    const onFs = () => { if (!document.body.contains(stage)) return document.removeEventListener('fullscreenchange', onFs); setTimeout(() => show(state.page), 150); };
    document.addEventListener('fullscreenchange', onFs);
    let sw = null;
    stage.addEventListener('pointerdown', (e) => { if (state.tool === 'gez') sw = [e.clientX, e.clientY]; });
    stage.addEventListener('pointerup', (e) => {
      if (!sw || state.tool !== 'gez') return;
      const dx = e.clientX - sw[0];
      if (Math.abs(dx) > 60 && Math.abs(e.clientY - sw[1]) < 60) (dx < 0 ? next : prev)();
      sw = null;
    });
    const clearBtn = $('[data-clear]', app);
    let clearArm = null;
    clearBtn.onclick = () => {
      if (!clearArm) {
        clearBtn.textContent = 'Emin misin? Tekrar bas';
        clearBtn.classList.add('warn');
        clearArm = setTimeout(() => { clearArm = null; clearBtn.textContent = '🗑 Bu sayfaları temizle'; clearBtn.classList.remove('warn'); }, 3000);
        return;
      }
      clearTimeout(clearArm);
      clearArm = null;
      clearBtn.textContent = '🗑 Bu sayfaları temizle';
      clearBtn.classList.remove('warn');
      for (const sf of surfaces) { pushUndo(sf.n); notes.pages[sf.n] = { texts: [], strokes: [] }; changed(sf.n); }
      show(state.page);
    };
    const onKey = (e) => {
      if (!document.body.contains(stage)) return document.removeEventListener('keydown', onKey);
      if (/^(TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') next();
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') prev();
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') { e.preventDefault(); openPrint(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); $('[data-undo]', app).click(); }
    };
    document.addEventListener('keydown', onKey);
    let rz = null;
    let lastW = stage.clientWidth;
    const onResize = () => {
      if (!document.body.contains(stage)) return window.removeEventListener('resize', onResize);
      clearTimeout(rz);
      rz = setTimeout(() => { if (Math.abs(stage.clientWidth - lastW) > 30) { lastW = stage.clientWidth; show(state.page); } }, 250);
    };
    window.addEventListener('resize', onResize);
    const onLeave = () => { if (dirty.size) saveNow(); };
    window.addEventListener('hashchange', onLeave, { once: true });
    window.addEventListener('pagehide', onLeave, { once: true });

    setTool('yazi');
    refreshNoted();
    await show(Number(q.get('s')) || Number(store.get(lastPageKey(f.id))) || 1);
  };

  // Panelim için: kitap notlarım
  BB.renderMyNotes = async (el) => {
    let list = [];
    try { list = await BB.api('/api/notlarim'); } catch { /* yok */ }
    el.innerHTML = list.length
      ? `<div class="grid g2">${list.map((n) => `<a class="mat" href="#/kitap/${n.fileId}?s=${n.pages[0]}"><span class="mi">📖</span><div class="mt"><b>${esc(n.name)}</b><span class="small muted">${n.pages.length} notlu sayfa: ${n.pages.slice(0, 8).join(', ')}${n.pages.length > 8 ? '…' : ''}</span></div><span class="btn small aqua">Aç</span></a>`).join('')}</div>`
      : '<p class="muted">Henüz kitaplara not almadın. Bir ders kitabını açıp ✍️ Yaz aracıyla boşluklara yazabilirsin.</p>';
  };
})();
