// Başarılı Beyinler – istemci (çekirdek, yönlendirme, öğrenci sayfaları)
'use strict';
const BB = (window.BB = { routes: {}, cat: null, me: null, progress: null, materials: null });

// ------------------------------------------------------------------ yardımcılar
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (s) => String(s ?? '').toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').normalize('NFD').replace(/[̀-ͯ]/g, '');
Object.assign(BB, { $, $$, esc, norm });

BB.api = async (url, opts = {}) => {
  const o = { ...opts, headers: { 'content-type': 'application/json', ...(opts.headers || {}) } };
  if (o.body && typeof o.body !== 'string') o.body = JSON.stringify(o.body);
  const r = await fetch(url, o);
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || 'İşlem başarısız');
  return data;
};
BB.toast = (msg, kind = '') => {
  const t = document.createElement('div');
  t.className = 'toast ' + kind;
  t.textContent = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => t.remove(), 4200);
};
BB.modal = (html, cls = '') => {
  const m = $('#modal');
  m.innerHTML = `<div class="box glass ${cls}" role="dialog" aria-modal="true">${html}</div>`;
  m.hidden = false;
  m.onclick = (e) => { if (e.target === m) BB.closeModal(); };
  $('[data-close]', m)?.addEventListener('click', BB.closeModal);
  $$('[data-close]', m).forEach((b) => b.addEventListener('click', BB.closeModal));
  setTimeout(() => $('input,select,textarea,button', m)?.focus(), 30);
  return m;
};
BB.closeModal = () => { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; };
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#modal').hidden) BB.closeModal(); });
BB.ask = (title, text, okLabel = 'Evet', danger = false) => new Promise((resolve) => {
  const m = BB.modal(`<h3>${esc(title)}</h3><p class="muted">${esc(text)}</p><div class="actions"><button class="btn ghost" data-no>Vazgeç</button><button class="btn ${danger ? 'danger' : ''}" data-yes>${esc(okLabel)}</button></div>`);
  $('[data-no]', m).onclick = () => { BB.closeModal(); resolve(false); };
  $('[data-yes]', m).onclick = () => { BB.closeModal(); resolve(true); };
});
BB.confetti = () => {
  const em = ['🎉', '⭐', '🌟', '🧠', '✨', '🎈'];
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('span');
    s.className = 'confetti';
    s.textContent = em[i % em.length];
    s.style.left = Math.random() * 100 + 'vw';
    s.style.animationDuration = 1.8 + Math.random() * 1.6 + 's';
    s.style.animationDelay = Math.random() * .4 + 's';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 4000);
  }
};
BB.ytId = (url) => { const m = /(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/.exec(String(url || '')); return m ? m[1] : null; };
BB.today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
BB.fmtDate = (iso) => new Date(iso).toLocaleString('tr-TR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
BB.fmtSize = (n) => n > 1e6 ? (n / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1e3)) + ' KB';
BB.DIFF = { kolay: 'Kolay', orta: 'Orta', zor: 'Zor', 'yeni-nesil': 'Yeni nesil' };
BB.POOL = { tarama: 'Konu tarama', degerlendirme: 'Konu sonu', genel: 'Genel' };

// ------------------------------------------------------------------ katalog
BB.loadCatalog = async () => {
  BB.cat = await BB.api('/api/katalog');
  const c = BB.cat;
  c.grade = (id) => c.grades.find((g) => g.id === Number(id));
  c.subject = (id) => c.subjects.find((s) => s.id === id);
  c.unit = (id) => c.units.find((u) => u.id === id);
  c.topic = (id) => c.topics.find((t) => t.id === id);
  c.subjectsOf = (gid) => c.subjects.filter((s) => s.gradeId === Number(gid)).sort((a, b) => a.sort - b.sort);
  c.unitsOf = (sid) => c.units.filter((u) => u.subjectId === sid).sort((a, b) => a.sort - b.sort);
  c.topicsOf = (uid) => c.topics.filter((t) => t.unitId === uid).sort((a, b) => a.sort - b.sort);
  c.topicsOfSubject = (sid) => c.topics.filter((t) => t.subjectId === sid);
};
// Konu açılabilir mi?  yayımlanmış (tam içerik)  ya da  doğrulanmış videolu (yalnızca video ders)
BB.topicMode = (t) => (t.status === 'published' && t.content ? 'full' : t.video?.url ? 'video' : 'soon');

// ------------------------------------------------------------------ ilerleme (tarayıcı + profil seçiliyse VERİ klasörü)
const PKEY = 'bb_ilerleme_v1';
const emptyProgress = () => ({ topics: {}, dailyGoal: 3, daily: {}, attempts: [] });
function readLocal() { try { const r = localStorage.getItem(PKEY + (BB.me ? ':' + BB.me.id : '')); if (r) return { ...emptyProgress(), ...JSON.parse(r) }; } catch { /* yok */ } return emptyProgress(); }
function writeLocal(p) { try { localStorage.setItem(PKEY + (BB.me ? ':' + BB.me.id : ''), JSON.stringify(p)); } catch { /* yok */ } }
function mergeProgress(a, b) {
  const topics = { ...a.topics };
  for (const [id, t] of Object.entries(b.topics || {})) {
    const cur = topics[id];
    topics[id] = !cur ? t : {
      sections: [...new Set([...(cur.sections || []), ...(t.sections || [])])],
      activities: [...new Set([...(cur.activities || []), ...(t.activities || [])])],
      video: cur.video || t.video, completed: cur.completed || t.completed,
      lastVisit: (cur.lastVisit || '') > (t.lastVisit || '') ? cur.lastVisit : t.lastVisit,
    };
  }
  const daily = { ...a.daily };
  for (const [d, n] of Object.entries(b.daily || {})) daily[d] = Math.max(daily[d] || 0, n);
  const seen = new Set((a.attempts || []).map((x) => x.id));
  const attempts = [...(a.attempts || []), ...(b.attempts || []).filter((x) => !seen.has(x.id))].sort((x, y) => String(y.date).localeCompare(String(x.date))).slice(0, 200);
  const last = [a, b].filter((p) => p.lastTopicId).sort((x, y) => String(y.topics[y.lastTopicId]?.lastVisit || '').localeCompare(String(x.topics[x.lastTopicId]?.lastVisit || '')))[0];
  return { topics, daily, attempts, dailyGoal: a.dailyGoal || b.dailyGoal || 3, lastTopicId: last?.lastTopicId };
}
let syncTimer = null;
BB.loadProgress = async (adoptGuest = false) => {
  const guest = adoptGuest ? readLocal() : null; // yeni profil: misafirken yapılan çalışmayı profile taşı
  const res = await BB.api('/api/ilerleme').catch(() => null);
  BB.me = res?.student || null;
  let p = readLocal();
  if (guest) p = mergeProgress(p, guest);
  if (BB.me && res.data) p = mergeProgress(p, res.data);
  BB.progress = p;
  writeLocal(p);
  if (BB.me) BB.api('/api/ilerleme', { method: 'PUT', body: p }).catch(() => {});
  renderWho();
};
BB.update = (fn) => {
  BB.progress = fn(structuredClone(BB.progress));
  writeLocal(BB.progress);
  if (BB.me) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => BB.api('/api/ilerleme', { method: 'PUT', body: BB.progress }).catch(() => {}), 600);
  }
};
BB.touch = (topicId, patch) => BB.update((p) => {
  const t = p.topics[topicId] || { sections: [], activities: [], video: false, completed: false, lastVisit: '' };
  if (patch.section && !t.sections.includes(patch.section)) t.sections.push(patch.section);
  if (patch.activity && !t.activities.includes(patch.activity)) { t.activities.push(patch.activity); p.daily[BB.today()] = (p.daily[BB.today()] || 0) + 1; }
  if (patch.video) t.video = true;
  if (patch.completed) t.completed = true;
  t.lastVisit = new Date().toISOString();
  p.topics[topicId] = t;
  p.lastTopicId = topicId;
  return p;
});
BB.topicPercent = (t) => {
  const pr = BB.progress.topics[t.id];
  if (!pr) return 0;
  if (BB.topicMode(t) === 'video') return pr.video ? 100 : 0;
  if (BB.topicMode(t) === 'soon') return pr.sections.includes('sinav') ? 100 : 0;
  const parts = ['video', 'sunum', 'ders', 'harita', 'etkinlik', 'tarama', 'degerlendirme'];
  const done = parts.filter((k) => (k === 'video' ? pr.video : pr.sections.includes(k))).length;
  return Math.round((done / parts.length) * 100);
};
BB.subjectPercent = (sid) => {
  const ts = BB.cat.topicsOfSubject(sid).filter((t) => BB.topicMode(t) !== 'soon');
  if (!ts.length) return 0;
  return Math.round(ts.reduce((a, t) => a + BB.topicPercent(t), 0) / ts.length);
};

function renderWho() {
  const w = $('#who');
  w.innerHTML = BB.me ? `<span class="av">${esc(BB.me.avatar)}</span><span class="nm">${esc(BB.me.name)}</span>` : `<span class="av">👤</span><span class="nm">Profil seç</span>`;
}
BB.renderWho = renderWho;

// ------------------------------------------------------------------ yönlendirme
const NAV_OF = { '': 'home', sinif: (a) => 'sinif' + a[0], ders: (a) => 'sinif' + (BB.cat.subject(a[0])?.gradeId || ''), konu: (a) => 'sinif' + (BB.cat.topic(a[0])?.gradeId || ''), sinavlar: 'sinavlar', sinav: 'sinavlar', panel: 'panel', materyaller: 'kitaplar', kitaplar: 'kitaplar', tahta: 'tahta', kitap: 'kitaplar', hafta: (a) => 'sinif' + a[0], bilsem: 'sinif3', 'bilsem-test': 'sinif3', 'bilsem-oyun': 'sinif3', 'bilsem-ders': 'sinif3', akis: (a) => 'sinif' + a[0], yonetim: 'yonetim' };
let leaveHooks = [];
BB.onLeave = (fn) => leaveHooks.push(fn);
async function route() {
  leaveHooks.forEach((f) => { try { f(); } catch { /* yok */ } });
  leaveHooks = [];
  const hash = location.hash.replace(/^#\/?/, '');
  const [pathPart, query = ''] = hash.split('?');
  const parts = pathPart.split('/').filter(Boolean).map(decodeURIComponent);
  const name = parts[0] || '';
  const args = parts.slice(1);
  const nav = NAV_OF[name];
  const navKey = typeof nav === 'function' ? nav(args) : nav;
  $$('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.route === navKey));
  $('#nav').classList.remove('open');
  const fn = BB.routes[name] || BB.routes['404'];
  const app = $('#app');
  try {
    await fn(app, args, new URLSearchParams(query));
  } catch (e) {
    console.error(e);
    app.innerHTML = `<div class="wrap section"><div class="glass card empty"><img src="/assets/maskot.svg" alt=""><h2>Bir sorun oluştu</h2><p>${esc(e.message)}</p><a class="btn" href="#/">Ana sayfaya dön</a></div></div>`;
  }
  if (!history.state?.keepScroll) window.scrollTo(0, 0);
}
BB.go = (h) => { if (location.hash === h) route(); else location.hash = h; };
BB.rerender = route;
window.addEventListener('hashchange', route);

// ------------------------------------------------------------------ ortak parçalar
BB.crumbs = (items) => `<nav class="crumbs" aria-label="Konum">${items.map((it, i) => (i ? '<span class="sep">›</span>' : '') + (it[1] ? `<a href="${it[1]}">${esc(it[0])}</a>` : `<span>${esc(it[0])}</span>`)).join('')}</nav>`;
const ART_KEYS = ['matematik', 'fen', 'hayat', 'turkce', 'ingilizce', 'sosyal', 'trafik', 'ihvd'];
BB.subjectArt = (s) => { const k = String(s?.id || '').split('-')[1]; return `/assets/dersler/${ART_KEYS.includes(k) ? k : 'matematik'}.svg`; };
const subjectDesc = (s) => {
  const us = BB.cat.unitsOf(s.id);
  if (!us.length) return 'Kitaplar ve çalışma fasikülleri. E-kitap olarak aç, üzerine yaz.';
  return us.slice(0, 3).map((u) => u.name.replace(/\s*\(\d\)$/, '')).filter((v, i, a) => a.indexOf(v) === i).join(' · ');
};
const subjectCard = (s) => {
  const ts = BB.cat.topicsOfSubject(s.id);
  const full = ts.filter((t) => BB.topicMode(t) === 'full').length;
  const vids = ts.filter((t) => t.video?.url).length;
  const pct = BB.subjectPercent(s.id);
  const us = BB.cat.unitsOf(s.id).length;
  return `<a class="glass subject-card art" href="#/ders/${s.id}">
    <div class="sc-cover"><img src="${BB.subjectArt(s)}" alt="" loading="lazy"><span class="sc-badge">${s.gradeId}. SINIF</span><span class="ic c-${s.color}">${s.icon}</span></div>
    <div class="sc-body"><h3>${esc(s.name)}</h3><p>${esc(subjectDesc(s))}</p>
      <div class="meta">${us ? `<span class="chip">${us} ünite · ${ts.length} konu</span>` : '<span class="chip">📚 Kitaplar</span>'}${full ? `<span class="chip ok">${full} tam konu</span>` : ''}${vids ? `<span class="chip aqua">▶ ${vids} video</span>` : ''}</div>
      ${pct ? `<div class="bar"><i style="width:${pct}%"></i></div><div class="small muted" style="margin-top:4px">%${pct} tamamlandı</div>` : ''}
    </div></a>`;
};
BB.qTotal = (t) => Object.values(t.questionCounts || {}).reduce((a, b) => a + b, 0);
const topicIcon = (t) => ({ full: '📘', video: '🎬', soon: '⏳' }[BB.topicMode(t)]);

// ------------------------------------------------------------------ sayfalar
BB.routes[''] = async (app) => {
  const c = BB.cat;
  const g = BB.me?.gradeId || 3;
  const last = BB.progress.lastTopicId && c.topic(BB.progress.lastTopicId);
  const todayN = BB.progress.daily[BB.today()] || 0;
  const goal = BB.progress.dailyGoal || 3;
  const allBooks = (await BB.getMaterials().catch(() => [])).filter((f) => f.kind === 'pdf' && (!BB.me || f.gradeId === g));
  const books = allBooks.slice(0, 6);
  const wk = BB.currentWeek ? BB.currentWeek() : null;
  const weekT = wk && BB.weekPlan ? BB.weekPlan(g, wk.n)[0]?.t : null;
  const tile = (href, icon, title, sub, cls) => `<a class="kid-tile ${cls}" href="${href}"><span class="ki">${icon}</span><b>${title}</b><small>${sub}</small></a>`;
  app.innerHTML = `
  <section class="hero2"><div class="wrap hero2-in">
    <div class="h2-text">
      <span class="eyebrow">— ${BB.me ? `Merhaba ${esc(BB.me.name.split(' ')[0])}! 👋` : '2, 3 ve 4. sınıf dijital eğitim platformu'}</span>
      <h1>Öğrenmek hiç bu kadar <span class="grad">eğlenceli</span> olmamıştı.</h1>
      <p>${BB.me ? `Bugün ${todayN} / ${goal} görev tamamladın. Videolu dersler, e-kitaplar, etkinlikler ve sınavlar seni bekliyor.` : 'Videolu dersler, e-kitaplar, etkinlikler ve sınavlar tek bir yerde. Önce profilini seç, sonra öğrenmeye başla!'}</p>
      <div class="row h2-cta">${BB.me ? `<a class="btn big" href="#/sinif/${g}">Derslere başla →</a>` : '<a class="btn big" href="#/panel">⭐ Profilimi seç</a>'}<a class="btn big ghost" href="#/kitaplar${BB.me ? '?sinif=' + g : ''}">📚 Kitaplığı aç</a></div>
      <div class="h2-chips"><span>🎬 Video dersler</span><span>📖 E-kitaplar</span><span>✅ Sınavlar</span><span>🧠 BİLSEM</span><span>🧮 Yazı tahtası</span></div>
    </div>
    <div class="h2-art"><img class="sway" src="/assets/maskot.svg" alt="">
      ${weekT ? `<a class="float-card f1" href="#/akis/${g}"><span>📅</span><div><b>Bu hafta</b><small>${esc(weekT.title)}</small></div></a>` : ''}
      <div class="float-card f2"><span>🔥</span><div><b>${todayN} / ${goal}</b><small>Bugünkü görevlerin</small></div></div>
    </div>
  </div>
  <div class="wrap stats">
    ${[['📘', c.topics.filter((t) => t.gradeId === g).length, 'Konu', 't-blue'], ['🎬', c.topics.filter((t) => t.gradeId === g && t.video?.url).length, 'Video ders', 't-pink'], ['✅', c.topics.filter((t) => t.gradeId === g).reduce((a, t) => a + BB.qTotal(t), 0), 'Çözümlü soru', 't-green'], ['📚', allBooks.length, 'E-kitap', 't-orange']].map(([i, n, l, cl]) => `<div class="glass stat"><span class="st-ic ${cl}">${i}</span><div><b>${n}</b><small>${l}</small></div></div>`).join('')}
  </div></section>
  <section class="section kid-sec"><div class="wrap">
    ${last ? `<a class="kid-continue" href="#/konu/${last.id}"><span>▶</span><div><small>Kaldığın yerden devam et</small><b>${esc(last.title)}</b></div></a>` : ''}
    <div class="kid-tiles">
      ${tile('#/sinif/' + g, '🎬', 'Derslerim', 'Videolar ve konular', 't-blue')}
      ${tile('#/kitaplar' + (BB.me ? '?sinif=' + g : ''), '📚', 'Kitaplarım', 'Oku, yaz, işaretle', 't-green')}
      ${tile('#/sinavlar?sinif=' + g, '✅', 'Sınav çöz', 'Kendini dene', 't-pink')}
      ${tile('#/tahta', '🧮', 'Yazı tahtası', 'Problem çöz', 't-orange')}
      ${tile('#/panel', '⭐', 'Panelim', 'Puanların ve rozetlerin', 't-purple')}
    </div>
  </div></section>
  ${BB.weekCard ? `<section class="section" style="padding-bottom:0"><div class="wrap">${BB.weekCard(g)}</div></section>` : ''}
  ${g === 3 && BB.bilsemCard ? `<section class="section" style="padding-bottom:0"><div class="wrap">${BB.bilsemCard()}</div></section>` : ''}
  <section class="section"><div class="wrap"><div class="sec-head"><div><span class="eyebrow">— Dersler</span><h2>${g}. sınıf dersleri</h2><p>Bir derse dokun: videolar, konu anlatımları, etkinlikler ve sınavlar.</p></div><a class="btn ghost" href="#/sinif/${g}">Tümü →</a></div>
    <div class="grid g3">${c.subjectsOf(g).map(subjectCard).join('')}</div></div></section>
  ${books.length ? `<section class="section"><div class="wrap"><div class="sec-head"><div><h2>📖 Kitaplarım</h2></div><a class="btn ghost small" href="#/kitaplar${BB.me ? '?sinif=' + g : ''}">Hepsini gör →</a></div><div class="books">${books.map(BB.bookCard).join('')}</div></div></section>` : ''}
  <section class="section"><div class="wrap">
    <div class="sec-head"><div><h2>Sınıfını seç</h2></div></div>
    <div class="grid g3">${c.grades.map((gr) => `
      <a class="glass grade-card" href="#/sinif/${gr.id}">
        <div class="gc-art">${c.subjectsOf(gr.id).slice(0, 3).map((x) => `<img src="${BB.subjectArt(x)}" alt="" loading="lazy">`).join('')}</div>
        <span class="num">${gr.id}</span>
        <h3>${esc(gr.name)}</h3>
        <div class="subs">${c.subjectsOf(gr.id).map((s) => `<span class="chip">${s.icon} ${esc(s.name)}</span>`).join('')}</div>
      </a>`).join('')}</div>
  </div></section>`;
  if (BB.bindCovers) BB.bindCovers(app);
};

BB.routes.sinif = async (app, [gid], q) => {
  const g = BB.cat.grade(gid);
  if (!g) return BB.routes['404'](app);
  app.innerHTML = `<div class="wrap">
    ${BB.crumbs([['Ana Sayfa', '#/'], [g.name]])}
    <div class="hero-band"><div class="hb-text"><span class="eyebrow">— ${BB.cat.subjectsOf(g.id).length} ders · ${BB.cat.topics.filter((t) => t.gradeId === g.id).length} konu</span><h1>${esc(g.name)}</h1><p>${esc(g.description)}</p></div>
      <div class="hb-art">${BB.cat.subjectsOf(g.id).slice(0, 3).map((x, i) => `<img class="a${i}" src="${BB.subjectArt(x)}" alt="">`).join('')}</div></div>
    ${g.id === 4 ? `<div class="note warn" style="margin:8px 0 18px">4. sınıfta 2026-2027 eğitim yılında 2018 öğretim programları uygulanmaktadır; Maarif Modeli 4. sınıfta 2027-2028'de başlayacaktır.</div>` : ''}
    ${BB.weekPicker ? BB.weekPicker(g.id, Number(q?.get?.('h')) || 0) : ''}
    ${g.id === 3 && BB.bilsemCard ? BB.bilsemCard() : ''}
    <h2 style="margin:22px 0 12px">Dersler</h2>
    <div class="grid g3" style="padding-bottom:30px">${BB.cat.subjectsOf(g.id).map(subjectCard).join('')}</div>
  </div>`;
  if (BB.bindWeekPicker) BB.bindWeekPicker(app);
};

BB.routes.ders = async (app, [sid]) => {
  const c = BB.cat;
  const s = c.subject(sid);
  if (!s) return BB.routes['404'](app);
  const g = c.grade(s.gradeId);
  const mats = (await BB.getMaterials()).filter((f) => f.subjectId === s.id);
  app.innerHTML = `<div class="wrap">
    ${BB.crumbs([['Ana Sayfa', '#/'], [g.name, '#/sinif/' + g.id], [s.name]])}
    <div class="hero-band"><div class="hb-text"><span class="eyebrow">— ${g.name} · ${c.unitsOf(s.id).length ? c.unitsOf(s.id).length + ' ünite' : 'Kitaplar'}</span><h1>${s.icon} ${esc(s.name)}</h1><p>${esc(s.programNote || subjectDesc(s))}</p></div>
      <div class="hb-art one"><img src="${BB.subjectArt(s)}" alt=""></div></div>
    ${c.unitsOf(s.id).length ? `<div class="row small muted" style="margin:6px 0 16px"><span class="chip ok">📘 Tam içerik</span><span class="chip aqua">🎬 Video ders</span><span class="chip">⏳ Video hazırlanıyor · konu sınavı hazır</span><a class="btn small pink" href="#/sinav/${encodeURIComponent(s.id + '-ders-deneme')}">📝 ${esc(s.name)} ders deneme sınavı</a></div>` : ''}
    ${c.unitsOf(s.id).map((u, i) => `
      <details class="glass unit" ${i < 2 ? 'open' : ''}>
        <summary><span class="n">${i + 1}</span>${esc(u.name)}<span class="chev">▾</span></summary>
        <div class="topics">${c.topicsOf(u.id).map((t) => {
          const mode = BB.topicMode(t);
          const pct = BB.topicPercent(t);
          const inner = `<span class="ti">${topicIcon(t)}</span><div style="min-width:0"><h4>${esc(t.title)}</h4>${t.summary ? `<p>${esc(t.summary)}</p>` : ''}
            <div class="tags">${mode === 'full' ? '<span class="chip ok">Tam içerik</span>' : mode === 'video' ? '<span class="chip aqua">Video ders</span>' : '<span class="chip">✅ Konu sınavı</span>'}${pct === 100 ? '<span class="chip ok">✓ Bitti</span>' : pct ? `<span class="chip warn">%${pct}</span>` : ''}</div></div>`;
          return mode === 'soon' && !BB.qTotal(t) ? `<div class="topic soon" title="Bu konunun içeriği hazırlanıyor">${inner}</div>` : `<a class="topic ${pct === 100 ? 'done' : ''}" href="#/konu/${t.id}">${inner}</a>`;
        }).join('')}</div>
      </details>`).join('')}
    ${s.eba ? `<div class="glass card row" style="margin:18px 0;justify-content:space-between;gap:12px"><div><b>🏫 EBA'da bu ders</b><div class="small muted">MEB'in EBA sitesindeki ${esc(s.name)} temaları, etkileşimli içerikleri ve videoları. Konular bu platformdaki temalarla aynı sırada. EBA girişi ve internet gerekir.</div></div><a class="btn aqua" href="${esc(s.eba)}" target="_blank" rel="noopener noreferrer">EBA'da aç ↗</a></div>` : ''}
    <div class="section"><div class="sec-head"><div><span class="eyebrow">Klasörden gelenler</span><h2>Ders kitapları ve materyaller</h2><p>VERİ\\Materyaller\\${esc(g.name)}\\${esc(s.name)} klasörüne koyduğunuz dosyalar burada görünür.</p></div>
      <button class="btn ghost small" data-open-folder>📂 Klasörü aç</button></div>
      ${mats.some((m) => m.kind === 'pdf') ? `<div class="books">${mats.filter((m) => m.kind === 'pdf').map(BB.bookCard).join('')}</div>` : ''}
      ${mats.some((m) => m.kind !== 'pdf') ? `<div class="grid g2" style="margin-top:14px">${mats.filter((m) => m.kind !== 'pdf').map(BB.matRow).join('')}</div>` : ''}
      ${mats.length ? '' : `<div class="glass card muted">Bu ders için henüz kitap eklenmedi. Kitabın PDF dosyasını klasöre kopyaladığınızda burada kapağıyla görünür.</div>`}
    </div>
  </div>`;
  $('[data-open-folder]', app).onclick = () => BB.api('/api/klasor-ac', { method: 'POST', body: { gradeId: g.id, subjectId: s.id } }).then(() => BB.toast('Klasör bilgisayarınızda açıldı')).catch((e) => BB.toast(e.message, 'bad'));
  BB.bindMaterials(app);
  if (BB.bindCovers) BB.bindCovers(app);
};

// ------------------------------------------------------------------ konu sayfası
const TABS = [
  ['video', '🎬 Video'], ['sunum', '🖼️ Sunum'], ['ders', '📖 Konu anlatımı'], ['harita', '🧩 Kavram haritası'],
  ['kartlar', '🃏 Bilgi kartları'], ['etkinlik', '🎮 Etkinlikler'], ['tarama', '📝 Tarama testi'], ['degerlendirme', '🏁 Konu sonu testi'],
];
BB.routes.konu = async (app, [tid], q) => {
  const c = BB.cat;
  const t = c.topic(tid);
  if (!t || (BB.topicMode(t) === 'soon' && !BB.qTotal(t))) return BB.routes['404'](app);
  const s = c.subject(t.subjectId);
  const g = c.grade(t.gradeId);
  const u = c.unit(t.unitId);
  const mode = BB.topicMode(t);
  const sinavTab = BB.qTotal(t) ? [['sinav', '✅ Konu sınavı']] : [];
  const tabs = [...(mode === 'full' ? TABS : mode === 'video' ? [['video', '🎬 Video']] : []), ...sinavTab];
  const active = tabs.some(([k]) => k === q.get('b')) ? q.get('b') : tabs[0][0];
  BB.touch(t.id, {});
  const pr = () => BB.progress.topics[t.id] || { sections: [] };
  const doneMark = (k) => (k === 'video' ? pr().video : pr().sections.includes(k) || (k === 'kartlar' && pr().sections.includes('harita')));
  app.innerHTML = `<div class="wrap">
    ${BB.crumbs([['Ana Sayfa', '#/'], [g.name, '#/sinif/' + g.id], [s.name, '#/ders/' + s.id], [t.title]])}
    <div class="topic-head has-art"><img class="th-art" src="${BB.subjectArt(s)}" alt="">
      <div class="row" style="margin-bottom:8px"><span class="chip">${s.icon} ${esc(s.name)}</span><span class="chip">${esc(u?.name || '')}</span>${mode === 'video' ? '<span class="chip aqua">Video ders</span>' : mode === 'soon' ? '<span class="chip">Konu sınavı</span>' : '<span class="chip ok">Tam içerik</span>'}${mode === 'full' ? '<button class="btn ghost small th-print" data-tprint title="Konu anlatımını yazdır">🖨️ Yazdır</button>' : ''}</div>
      <h1>${esc(t.title)}</h1>
      ${t.summary ? `<p class="muted" style="margin:6px 0 0">${esc(t.summary)}</p>` : ''}
      ${t.outcomes?.length ? `<div class="outcomes">${t.outcomes.map((o) => `<div class="outcome"><code>${esc(o.code)}</code><span>${esc(o.text)}${o.verified === false ? ' <span class="chip warn" title="Kod MEB kaynağından birebir doğrulanmadı">doğrulanacak</span>' : ''}</span></div>`).join('')}</div>` : ''}
    </div>
    ${tabs.length > 1 ? `<div class="tabs" role="tablist">${tabs.map(([k, l]) => `<a class="tab ${k === active ? 'active' : ''}" href="#/konu/${t.id}?b=${k}" role="tab">${l}${doneMark(k) ? ' <span class="tick">✓</span>' : ''}</a>`).join('')}</div>` : '<div style="height:14px"></div>'}
    <div class="glass panel" id="tabBody"></div>
    ${mode === 'video' ? `<div class="note warn" style="margin:-14px 0 30px">Bu konunun yazılı anlatımı ve etkinlikleri hazırlanıyor. Şimdilik doğrulanmış video dersle çalışabilir, konu sınavıyla kendini ölçebilirsin.</div>` : ''}
    ${mode === 'soon' ? `<div class="note warn" style="margin:-14px 0 30px">Bu konunun videosu ve anlatımı hazırlanıyor. Ders kitabından çalıştıktan sonra konu sınavıyla öğrendiklerini ölçebilirsin.</div>` : ''}
  </div>`;
  const pb = $('[data-tprint]', app);
  if (pb) pb.onclick = () => BB.printTopic(t, active);
  BB.renderTopicPart($('#tabBody', app), t, active);
};
BB.renderTopicPart = (body, t, key) => {
  const render = {
    video: () => BB.renderVideo(body, t),
    sunum: () => renderSlides(body, t),
    ders: () => renderLesson(body, t),
    harita: () => renderMap(body, t),
    kartlar: () => renderCards(body, t),
    etkinlik: () => BB.renderActivities(body, t, t.content.activities),
    tarama: () => renderTopicTest(body, t, 'tarama'),
    degerlendirme: () => renderTopicTest(body, t, 'degerlendirme'),
    sinav: () => renderKonuSinavi(body, t),
  };
  render[key]();
};

BB.renderVideo = (el, t) => {
  const v = t.video || {};
  const id = BB.ytId(v.url);
  let html = '';
  if (v.url) {
    html += id
      ? `<div class="video-box"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="${esc(t.title)} – ders videosu" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>`
      : `<div class="video-box"><video src="${esc(v.url)}" controls style="width:100%;height:100%"></video></div>`;
    html += `<div class="video-credit"><span>Kaynak: <b>${esc(v.provider || 'YouTube')}</b>${v.verifiedAt ? ` · bağlantı ${esc(v.verifiedAt)} tarihinde kontrol edildi` : ''}</span>
      <span class="row"><a class="btn ghost small" href="${esc(v.url)}" target="_blank" rel="noopener">YouTube'da aç ↗</a><button class="btn green small" data-watched>✓ İzledim</button></span></div>`;
    if (v.extra?.length) html += `<h3 style="margin-top:20px">Bu konunun diğer videoları</h3><div class="subvideos">${v.extra.map((x) => `<div><div class="video-box"><iframe src="https://www.youtube-nocookie.com/embed/${BB.ytId(x.url)}?rel=0" title="${esc(x.title)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div><div class="small muted" style="margin-top:6px">${esc(x.title)}${x.source ? ' · ' + esc(x.source.replace(' (YouTube)', '')) : ''}</div></div>`).join('')}</div>`;
  }
  if (v.scenes?.length) html += `<h3 style="margin:${v.url ? '26px' : '0'} 0 10px">${v.url ? 'Beyno ile kısa tekrar (animasyonlu anlatım)' : 'Beyno ile animasyonlu anlatım'}</h3><div id="scenes"></div>`;
  if (!v.url && !v.scenes?.length) html = '<p class="muted">Bu konu için video bulunmuyor.</p>';
  el.innerHTML = html;
  const w = $('[data-watched]', el);
  if (w) w.onclick = () => { BB.touch(t.id, { video: true, section: 'video' }); BB.toast('Harika! Video izlendi olarak işaretlendi.', 'good'); w.disabled = true; w.textContent = '✓ İzlendi'; };
  if (v.url) { const tm = setTimeout(() => BB.touch(t.id, { video: true }), 90_000); BB.onLeave(() => clearTimeout(tm)); }
  if (v.scenes?.length) renderScenes($('#scenes', el), t, v.scenes);
};

function renderScenes(el, t, scenes) {
  let i = 0;
  let speaking = false;
  const canSpeak = 'speechSynthesis' in window;
  const stop = () => { if (canSpeak) speechSynthesis.cancel(); speaking = false; };
  BB.onLeave(stop);
  const speak = () => {
    if (!canSpeak) return;
    stop();
    const u = new SpeechSynthesisUtterance(scenes[i].narration);
    u.lang = 'tr-TR'; u.rate = .95;
    const trVoice = speechSynthesis.getVoices().find((v) => v.lang?.startsWith('tr'));
    if (trVoice) u.voice = trVoice;
    u.onend = () => { speaking = false; if (auto && i < scenes.length - 1) { i++; draw(); speak(); } else if (i === scenes.length - 1) BB.touch(t.id, { video: true }); };
    speaking = true;
    speechSynthesis.speak(u);
  };
  let auto = false;
  const draw = () => {
    const s = scenes[i];
    el.innerHTML = `<div class="scene-stage"><div class="anim"><div class="emoji">${esc(s.emoji || '🧠')}</div><h3>${esc(s.title)}</h3><p>${esc(s.visual)}</p></div></div>
      <div class="scene-bar"><button class="btn ghost small" data-prev ${i ? '' : 'disabled'}>◀ Geri</button>
      ${canSpeak ? `<button class="btn small" data-play>${speaking ? '⏸ Durdur' : '🔊 Sesli anlat'}</button>` : ''}
      <span class="dots">${scenes.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</span>
      <button class="btn ghost small" data-next ${i < scenes.length - 1 ? '' : 'disabled'}>İleri ▶</button></div>
      <details class="reveal" style="margin-top:10px"><summary>Anlatım metnini göster</summary><p class="muted">${esc(s.narration)}</p></details>`;
    $('[data-prev]', el).onclick = () => { stop(); auto = false; i--; draw(); };
    $('[data-next]', el).onclick = () => { stop(); auto = false; i++; if (i === scenes.length - 1) BB.touch(t.id, { video: true }); draw(); };
    const p = $('[data-play]', el);
    if (p) p.onclick = () => { if (speaking) { auto = false; stop(); draw(); } else { auto = true; speak(); draw(); } };
  };
  draw();
}

function renderSlides(el, t) {
  const sl = t.content.slides;
  let i = 0;
  const draw = () => {
    const s = sl[i];
    el.innerHTML = `<div class="slide k-${s.kind || 'info'}"><h3>${s.emoji ? `<span>${esc(s.emoji)}</span>` : ''}${esc(s.title)}</h3><ul>${s.bullets.map((b) => `<li>${BB.md(b, true)}</li>`).join('')}</ul></div>
      <div class="slide-nav"><button class="btn ghost" data-p ${i ? '' : 'disabled'}>◀ Önceki</button><span class="muted">${i + 1} / ${sl.length}</span>
      ${i < sl.length - 1 ? '<button class="btn" data-n>Sonraki ▶</button>' : `<a class="btn green" href="#/konu/${t.id}?b=ders">Konu anlatımına geç ▶</a>`}</div>`;
    $('[data-p]', el).onclick = () => { i--; draw(); };
    const n = $('[data-n]', el);
    if (n) n.onclick = () => { i++; if (i === sl.length - 1) BB.touch(t.id, { section: 'sunum' }); draw(); };
  };
  if (sl.length === 1) BB.touch(t.id, { section: 'sunum' });
  draw();
  const onKey = (e) => { if (e.target.closest('input,textarea')) return; if (e.key === 'ArrowRight' && i < sl.length - 1) { i++; if (i === sl.length - 1) BB.touch(t.id, { section: 'sunum' }); draw(); } if (e.key === 'ArrowLeft' && i > 0) { i--; draw(); } };
  document.addEventListener('keydown', onKey);
  BB.onLeave(() => document.removeEventListener('keydown', onKey));
}

// basit markdown: **kalın**, satır sonları, "- " madde
BB.md = (text, inline = false) => {
  const fmt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  if (inline) return fmt(text);
  const lines = String(text || '').split('\n');
  let out = '';
  let list = false;
  for (const ln of lines) {
    if (/^\s*[-•]\s+/.test(ln)) { if (!list) { out += '<ul>'; list = true; } out += `<li>${fmt(ln.replace(/^\s*[-•]\s+/, ''))}</li>`; continue; }
    if (list) { out += '</ul>'; list = false; }
    if (ln.trim()) out += `<p>${fmt(ln)}</p>`;
  }
  return out + (list ? '</ul>' : '');
};

function renderLesson(el, t) {
  const L = t.content.lesson;
  el.innerHTML = `<div class="lesson">
    <p style="font-size:18px">${BB.md(L.intro, true)}</p>
    <h2>🎯 Bu derste neler öğreneceğiz?</h2><ul class="goals">${L.goals.map((x) => `<li>${BB.md(x, true)}</li>`).join('')}</ul>
    ${L.sections.map((s) => `<h2>${esc(s.heading)}</h2>${BB.md(s.body)}${s.important ? `<div class="important">⭐ <b>Önemli:</b> ${BB.md(s.important, true)}</div>` : ''}`).join('')}
    ${L.examples.length ? `<h2>✏️ Örnek çözümler</h2>${L.examples.map((x, i) => `<div class="example"><b>Örnek ${i + 1}:</b> ${BB.md(x.question, true)}<ol>${x.steps.map((s) => `<li>${BB.md(s, true)}</li>`).join('')}</ol><div class="ans">Cevap: ${BB.md(x.answer, true)}</div></div>`).join('')}` : ''}
    ${L.dailyLife.length ? `<h2>🏠 Günlük hayatta</h2><ul>${L.dailyLife.map((x) => `<li>${BB.md(x, true)}</li>`).join('')}</ul>` : ''}
    <h2>📌 Özet</h2><ul>${L.summary.map((x) => `<li>${BB.md(x, true)}</li>`).join('')}</ul>
    ${L.selfCheck.length ? `<h2>🤔 Kendini dene</h2>${L.selfCheck.map((x, i) => `<div class="example">${i + 1}. ${BB.md(x, true)}<details class="reveal"><summary>Cevabı göster</summary><p class="ans" style="margin:6px 0 0">${BB.md(L.selfCheckAnswers[i] || '', true)}</p></details></div>`).join('')}` : ''}
    <div class="row" style="margin-top:20px"><button class="btn green" data-done>✓ Konu anlatımını okudum</button><a class="btn ghost" href="#/konu/${t.id}?b=harita">Kavram haritası ▶</a></div>
  </div>`;
  $('[data-done]', el).onclick = (e) => { BB.touch(t.id, { section: 'ders' }); e.target.disabled = true; e.target.textContent = '✓ Okundu'; BB.toast('Süper! Şimdi kavram haritasına bak.', 'good'); };
}

function renderMap(el, t) {
  const m = t.content.conceptMap;
  el.innerHTML = `<div class="cmap"><div class="center">${esc(m.center)}</div><div class="branches">${m.branches.map((b) => `<div class="branch"><h4>${esc(b.label)}</h4><ul>${b.items.map((x) => `<li>${BB.md(x, true)}</li>`).join('')}</ul></div>`).join('')}</div></div>
    <div class="row" style="margin-top:18px"><a class="btn" href="#/konu/${t.id}?b=kartlar">Bilgi kartları ▶</a></div>`;
  BB.touch(t.id, { section: 'harita' });
}
function renderCards(el, t) {
  const cards = t.content.infoCards;
  el.innerHTML = `<p class="muted" style="margin-top:0">Kartın üzerine tıkla, arkasını gör! 🃏</p><div class="grid g4">${cards.map((c, i) => `<button class="flip" data-i="${i}" aria-label="Kartı çevir"><div class="inner"><div class="face front"><div><span class="e">${esc(c.emoji || '💡')}</span>${esc(c.front)}</div></div><div class="face back">${BB.md(c.back, true)}</div></div></button>`).join('')}</div>
    <div class="row" style="margin-top:18px"><a class="btn" href="#/konu/${t.id}?b=etkinlik">Etkinliklere geç ▶</a></div>`;
  const flipped = new Set();
  $$('.flip', el).forEach((b) => (b.onclick = () => { b.classList.toggle('on'); flipped.add(b.dataset.i); if (flipped.size === cards.length) BB.touch(t.id, { section: 'kartlar' }); }));
}
function renderTopicTest(el, t, pool) {
  const n = t.questionCounts?.[pool] || 0;
  const examId = (pool === 'tarama' ? 'konu-tarama__' : 'konu-degerlendirme__') + t.id;
  const last = BB.progress.attempts.find((a) => a.examId === examId);
  el.innerHTML = `<div style="text-align:center;padding:20px 0">
    <div style="font-size:60px">${pool === 'tarama' ? '📝' : '🏁'}</div>
    <h2>${pool === 'tarama' ? 'Konu Tarama Testi' : 'Konu Sonu Değerlendirme'}</h2>
    <p class="muted" style="max-width:560px;margin:10px auto">${pool === 'tarama' ? 'Konuyu ne kadar anladığını ölç. Her sorunun çözümünü test bitince görebilirsin.' : 'Konuyu bitirdin mi? Bu test, konunun tüm kazanımlarını kapsar. Cevaplar sınav bitmeden gösterilmez.'}</p>
    <div class="row" style="justify-content:center;margin:14px 0"><span class="chip">${n} soru</span><span class="chip">⏱ ${Math.max(10, Math.ceil(n * 1.5))} dakika</span>${last ? `<span class="chip ${last.percent >= 70 ? 'ok' : 'warn'}">Son sonucun: %${last.percent}</span>` : ''}</div>
    ${n ? `<a class="btn big pink" href="#/sinav/${examId}">Teste başla</a>` : '<p class="muted">Bu test için henüz soru eklenmedi.</p>'}
  </div>`;
}

function renderKonuSinavi(el, t) {
  const n = Math.min(10, BB.qTotal(t));
  const examId = 'konu-deneme__' + t.id;
  const tries = BB.progress.attempts.filter((a) => a.examId === examId);
  const best = tries.reduce((m, a) => Math.max(m, a.percent), -1);
  el.innerHTML = `<div style="text-align:center;padding:20px 0">
    <div style="font-size:60px">✅</div><h2>Konu Sınavı</h2>
    <p class="muted" style="max-width:560px;margin:10px auto">Bu konunun kazanımlarını ölçen süreli sınav. Kolaydan zora ve yeni nesil sorular var. Her girişte sorular karışık gelir; cevaplar ve çözümler sınav bitince gösterilir.</p>
    <div class="row" style="justify-content:center;margin:14px 0"><span class="chip">${n} soru</span><span class="chip">⏱ ${Math.max(10, Math.ceil(n * 1.5))} dakika</span>${tries.length ? `<span class="chip ${tries[0].percent >= 70 ? 'ok' : 'warn'}">Son: %${tries[0].percent}</span><span class="chip">En iyi: %${best}</span>` : ''}</div>
    <a class="btn big pink" href="#/sinav/${examId}">Sınava başla</a>
    <p class="small muted" style="margin-top:14px"><a href="#/sinavlar?sinif=${t.gradeId}" style="text-decoration:underline">${t.gradeId}. sınıf ders deneme sınavları</a></p>
  </div>`;
}

// ------------------------------------------------------------------ materyaller
const MAT_ICON = { pdf: '📕', sunum: '📊', belge: '📄', tablo: '📈', video: '🎞️', gorsel: '🖼️', ses: '🎵', diger: '📦' };
BB.getMaterials = async (force) => {
  if (!BB.materials || force) BB.materials = (await BB.api('/api/materyaller')).files;
  return BB.materials;
};
BB.matRow = (f) => {
  const viewable = ['pdf', 'gorsel'].includes(f.kind) || (f.kind === 'video' && ['mp4', 'webm', 'm4v', 'mov'].includes(f.ext)) || (f.kind === 'ses' && ['mp3', 'wav', 'm4a'].includes(f.ext));
  return `<div class="mat"><span class="mi">${MAT_ICON[f.kind] || '📦'}</span><div class="mt"><b title="${esc(f.name)}">${esc(f.name)}</b><span class="small muted">${f.ext.toUpperCase()} · ${BB.fmtSize(f.size)}${f.folder ? ' · ' + esc(f.folder) : ''}</span></div>
    <div class="acts">${f.kind === 'pdf' ? `<a class="btn small pink" href="#/kitap/${f.id}" title="Kitabı aç, boşluklara yaz, kalemle çiz">📖 Oku / Yaz</a>` : ''}${viewable && f.kind !== 'pdf' ? `<button class="btn small aqua" data-view="${f.id}">Göster</button>` : ''}${f.kind === 'pdf' ? '' : `<button class="btn small ghost" data-openf="${f.id}" title="Bilgisayardaki programla aç">Aç</button>`}</div></div>`;
};
BB.bindMaterials = (root) => {
  $$('[data-view]', root).forEach((b) => (b.onclick = () => {
    const f = BB.materials.find((x) => x.id === b.dataset.view);
    const src = `/api/materyal/${f.id}`;
    const media = f.kind === 'pdf' ? `<iframe src="${src}" title="${esc(f.name)}"></iframe>` : f.kind === 'gorsel' ? `<img src="${src}" alt="${esc(f.name)}">` : f.kind === 'video' ? `<video src="${src}" controls autoplay></video>` : `<audio src="${src}" controls autoplay style="width:100%"></audio>`;
    BB.modal(`<div class="row" style="justify-content:space-between;margin-bottom:10px"><h3 style="margin:0">${esc(f.name)}</h3><div class="row"><a class="btn small ghost" href="${src}?indir=1">İndir</a><button class="btn small" data-close>Kapat</button></div></div>${media}`, 'full');
  }));
  $$('[data-openf]', root).forEach((b) => (b.onclick = () => BB.api('/api/materyal-ac/' + b.dataset.openf, { method: 'POST' }).then(() => BB.toast('Dosya bilgisayarınızda açılıyor')).catch((e) => BB.toast(e.message, 'bad'))));
};
BB.routes.materyaller = async (app) => {
  const files = await BB.getMaterials(true);
  const groups = new Map();
  for (const f of files) {
    const key = f.subjectId ? BB.cat.subject(f.subjectId)?.name + ' · ' + BB.cat.grade(f.gradeId)?.name : f.gradeId ? BB.cat.grade(f.gradeId).name + ' (genel)' : 'Genel';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(f);
  }
  app.innerHTML = `<div class="wrap">${BB.crumbs([['Ana Sayfa', '#/'], ['Materyaller']])}
    <div class="sec-head" style="margin-top:14px"><div><span class="eyebrow">Canlı klasör</span><h1 style="font-size:36px">Dosyalar</h1><p>OKUL\\VERİ\\Materyaller klasörüne kopyaladığınız çalışma kâğıtları, sunumlar ve görseller burada sınıf ve derse göre listelenir.</p></div>
    <button class="btn ghost" data-root>📂 Materyaller klasörünü aç</button></div>
    ${files.length ? [...groups].map(([k, list]) => `<h3 style="margin:22px 0 10px">${esc(k)}</h3><div class="grid g2">${list.map(BB.matRow).join('')}</div>`).join('') : `<div class="glass card empty"><img src="/assets/maskot.svg" alt=""><h3>Henüz materyal yok</h3><p>Klasörü açıp örneğin <b>3. Sınıf\\Matematik</b> içine bir PDF koyun; birkaç saniye içinde burada görünür.</p></div>`}
    <div style="height:30px"></div></div>`;
  $('[data-root]', app).onclick = () => BB.api('/api/klasor-ac', { method: 'POST', body: {} }).then(() => BB.toast('Klasör açıldı')).catch((e) => BB.toast(e.message, 'bad'));
  BB.bindMaterials(app);
};

BB.linkSection = (links, title = 'Dijital kitaplar') => (links.length ? `<div class="section" style="padding-top:10px"><div class="sec-head"><div><span class="eyebrow">İlkokul1 dijital portal</span><h2>${esc(title)}</h2><p>Kitaplar yayıncının sitesinde, okulunuzun erişim koduyla açılır (internet gerekir). İçerikleri yayıncıya aittir; platforma kopyalanmadı.</p></div></div>
  <div class="grid g2">${links.map((l) => `<div class="mat"><span class="mi">🌐</span><div class="mt"><b title="${esc(l.title)}">${esc(l.title)}</b><span class="small muted">${esc(l.source || '')}</span></div><div class="acts"><a class="btn small aqua" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">Kitabı aç ↗</a></div></div>`).join('')}</div></div>` : '');

// ------------------------------------------------------------------ arama
BB.routes.ara = async (app, args, q) => {
  const term = q.get('q') || '';
  const n = norm(term);
  const hits = n.length < 2 ? [] : BB.cat.topics.filter((t) => norm(t.title + ' ' + t.summary + ' ' + (t.outcomes || []).map((o) => o.text).join(' ')).includes(n));
  app.innerHTML = `<div class="wrap">${BB.crumbs([['Ana Sayfa', '#/'], ['Arama']])}
    <h1 style="font-size:32px;margin:14px 0">“${esc(term)}” için sonuçlar</h1>
    ${hits.length ? `<div class="topics" style="padding:0">${hits.map((t) => { const s = BB.cat.subject(t.subjectId); const mode = BB.topicMode(t); const inner = `<span class="ti">${topicIcon(t)}</span><div><h4>${esc(t.title)}</h4><p>${t.gradeId}. sınıf · ${esc(s.name)}</p></div>`; return mode === 'soon' && !BB.qTotal(t) ? `<div class="topic soon">${inner}</div>` : `<a class="topic" href="#/konu/${t.id}">${inner}</a>`; }).join('')}</div>` : '<div class="glass card muted">Sonuç bulunamadı. Başka bir kelime deneyin.</div>'}
    <div style="height:30px"></div></div>`;
};

// ------------------------------------------------------------------ panel (öğrenci)
const AVATARS = ['🦉', '🦊', '🐼', '🐯', '🐬', '🦄', '🐢', '🦁', '🐸', '🐧', '🚀', '⚽'];
BB.routes.panel = async (app) => {
  const { list } = await BB.api('/api/ogrenciler');
  if (!BB.me) {
    app.innerHTML = `<div class="wrap section">
      <div class="sec-head"><div><span class="eyebrow">Panelim</span><h1 style="font-size:36px">Kim çalışıyor?</h1><p>Profilini seç; ilerlemen ve sınav sonuçların VERİ klasöründe senin adına saklansın.</p></div></div>
      <div class="profiles">${list.map((o) => `<button class="profile" data-id="${o.id}"><span class="av">${esc(o.avatar)}</span>${esc(o.name)}<small>${o.gradeId}. sınıf ${o.hasPin ? '🔒' : ''}</small></button>`).join('')}
        <button class="profile" data-new><span class="av">➕</span>Yeni profil<small>öğrenci ekle</small></button></div>
      <p class="muted small" style="margin-top:16px">Profil seçmeden de çalışabilirsin; o zaman ilerlemen yalnızca bu tarayıcıda tutulur.</p>
    </div>`;
    $$('[data-id]', app).forEach((b) => (b.onclick = () => login(list.find((o) => o.id === b.dataset.id))));
    $('[data-new]', app).onclick = newProfile;
    return;
  }
  const p = BB.progress;
  const results = await BB.api('/api/sonuclarim');
  const goal = p.dailyGoal || 3;
  const todayN = p.daily[BB.today()] || 0;
  // bu hafta: Pazartesi'den Pazar'a
  const GUN = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  const monday = new Date(); monday.setHours(0, 0, 0, 0); monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const todayKey = BB.today();
  const days = GUN.map((l, i) => { const d = new Date(monday); d.setDate(monday.getDate() + i); const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; return { k, n: p.daily[k] || 0, l, today: k === todayKey, future: k > todayKey }; });
  let streak = 0;
  for (let i = 0; ; i++) { const d = new Date(); d.setDate(d.getDate() - i); const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; if ((p.daily[k] || 0) > 0) streak++; else if (i > 0) break; if (i > 365) break; }
  const weak = new Map();
  for (const r of results.slice(0, 20)) for (const w of r.result.weakTopics) if (!weak.has(w.topicId)) weak.set(w.topicId, w);
  const completed = Object.entries(p.topics).filter(([id]) => BB.cat.topic(id) && BB.topicPercent(BB.cat.topic(id)) === 100).length;
  app.innerHTML = `<div class="wrap section">
    <div class="sec-head"><div class="row" style="gap:16px"><span style="font-size:64px">${esc(BB.me.avatar)}</span><div><span class="eyebrow">Panelim</span><h1 style="font-size:36px">Merhaba ${esc(BB.me.name)}!</h1><p>${BB.me.gradeId}. sınıf öğrencisi</p></div></div>
      <button class="btn ghost small" data-logout>Profil değiştir</button></div>
    <div class="kpis">
      <div class="kpi"><b>${todayN}/${goal}</b><span>bugünkü etkinlik hedefi</span><div class="bar"><i style="width:${Math.min(100, (todayN / goal) * 100)}%"></i></div></div>
      <div class="kpi"><b>${streak} 🔥</b><span>gün üst üste çalıştın</span></div>
      <div class="kpi"><b>${completed}</b><span>tamamlanan konu</span></div>
      <div class="kpi"><b>${results.length}</b><span>çözülen test / sınav</span></div>
    </div>
    <div class="grid g2" style="margin-top:18px">
      <div class="glass card"><h3>Bu hafta</h3><div class="week">${days.map((d) => `<div class="day ${d.today ? 'today' : ''} ${d.future ? 'future' : ''}"><b>${d.n || ''}</b><div class="col"><i style="height:${Math.min(100, d.n * 20)}%"></i></div><span>${d.l}</span></div>`).join('')}</div>
        <div class="row" style="margin-top:12px"><label class="small muted">Günlük hedef:</label><select class="inp" style="width:auto" data-goal>${[1, 2, 3, 4, 5, 6, 8, 10].map((n) => `<option ${n === goal ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>
      <div class="glass card"><h3>Tekrar etmen gereken konular</h3>${weak.size ? `<div class="grid" style="margin-top:12px">${[...weak.values()].slice(0, 6).map((w) => `<a class="topic" href="#/konu/${w.topicId}"><span class="ti">🔁</span><div><h4>${esc(w.title)}</h4><p>Son testte %${w.percent} başarı</p></div></a>`).join('')}</div>` : '<p class="muted">Harika! Şu an tekrar etmen gereken konu görünmüyor. Test çözdükçe burası güncellenir.</p>'}</div>
    </div>
    <h2 style="margin:28px 0 12px">Derslerim</h2>
    <div class="grid g3">${BB.cat.subjectsOf(BB.me.gradeId).map(subjectCard).join('')}</div>
    <h2 style="margin:28px 0 12px">Kitap notlarım</h2><div class="glass card" id="myNotes"><div class="loading"><div class="spinner"></div></div></div>
    <h2 style="margin:28px 0 12px">Sınav ve test geçmişim</h2>
    ${results.length ? `<div class="glass tbl-wrap"><table class="tbl"><thead><tr><th>Tarih</th><th>Sınav</th><th>Doğru</th><th>Yanlış</th><th>Boş</th><th>Başarı</th></tr></thead><tbody>${results.map((r) => `<tr><td>${BB.fmtDate(r.finishedAt)}</td><td>${esc(r.examTitle)}</td><td>${r.result.correct}</td><td>${r.result.wrong}</td><td>${r.result.blank}</td><td><span class="chip ${r.result.percent >= 70 ? 'ok' : r.result.percent >= 50 ? 'warn' : 'red'}">%${r.result.percent}</span></td></tr>`).join('')}</tbody></table></div>` : '<div class="glass card muted">Henüz test çözmedin. <a href="#/sinavlar" style="color:var(--sun);font-weight:800">Sınavlara göz at →</a></div>'}
  </div>`;
  if (BB.renderMyNotes) BB.renderMyNotes($('#myNotes', app));
  $('[data-logout]', app).onclick = async () => { await BB.api('/api/ogrenci/cikis', { method: 'POST' }); await BB.loadProgress(); BB.rerender(); };
  $('[data-goal]', app).onchange = (e) => { BB.update((pp) => ({ ...pp, dailyGoal: Number(e.target.value) })); BB.rerender(); };
};
async function login(o) {
  const doLogin = async (pin) => {
    await BB.api('/api/ogrenci/giris', { method: 'POST', body: { id: o.id, pin } });
    await BB.loadProgress();
    BB.toast(`Hoş geldin ${o.name}!`, 'good');
    BB.rerender();
  };
  if (!o.hasPin) return doLogin('').catch((e) => BB.toast(e.message, 'bad'));
  const m = BB.modal(`<h3>${esc(o.avatar)} ${esc(o.name)}</h3><form data-f><div class="fld"><label>4 haneli şifren</label><input name="pin" inputmode="numeric" maxlength="4" autocomplete="off" required></div><div class="err" data-err></div><div class="actions"><button type="button" class="btn ghost" data-close>Vazgeç</button><button class="btn">Giriş</button></div></form>`);
  $('[data-f]', m).onsubmit = (e) => { e.preventDefault(); doLogin(e.target.pin.value).then(BB.closeModal).catch((er) => ($('[data-err]', m).textContent = er.message)); };
}
function newProfile() {
  let av = AVATARS[0];
  const m = BB.modal(`<h3>Yeni öğrenci profili</h3><form data-f>
    <div class="fld"><label>Adın</label><input name="name" maxlength="40" required></div>
    <div class="fld"><label>Sınıfın</label><select name="gradeId"><option value="2">2. sınıf</option><option value="3" selected>3. sınıf</option><option value="4">4. sınıf</option></select></div>
    <div class="fld"><label>Avatarını seç</label><div class="avatars">${AVATARS.map((a, i) => `<button type="button" class="${i ? '' : 'sel'}" data-av="${a}">${a}</button>`).join('')}</div></div>
    <div class="fld"><label>4 haneli şifre (isteğe bağlı)</label><input name="pin" inputmode="numeric" maxlength="4" pattern="\\d{4}" autocomplete="off"><span class="hint">Aynı bilgisayarı kardeşlerle paylaşıyorsan şifre koyabilirsin.</span></div>
    <div class="err" data-err></div><div class="actions"><button type="button" class="btn ghost" data-close>Vazgeç</button><button class="btn">Profili oluştur</button></div></form>`);
  $$('[data-av]', m).forEach((b) => (b.onclick = () => { av = b.dataset.av; $$('[data-av]', m).forEach((x) => x.classList.toggle('sel', x === b)); }));
  $('[data-f]', m).onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target;
    try {
      await BB.api('/api/ogrenciler', { method: 'POST', body: { name: f.name.value, gradeId: f.gradeId.value, pin: f.pin.value, avatar: av } });
      BB.closeModal();
      await BB.loadProgress(true);
      BB.toast('Profil oluşturuldu. Hadi başlayalım!', 'good');
      BB.rerender();
    } catch (er) { $('[data-err]', m).textContent = er.message; }
  };
}

// ------------------------------------------------------------------ hakkında, 404
BB.routes.hakkinda = async (app) => {
  const units = BB.cat.units.filter((u) => u.sourceUrl);
  app.innerHTML = `<div class="wrap section" style="max-width:900px">
    <div class="row" style="gap:20px;margin-bottom:10px"><img src="/assets/logo-3d.svg" alt="Başarılı Beyinler logosu" style="width:140px"><div><span class="eyebrow">Hakkında</span><h1 style="font-size:36px">Başarılı Beyinler</h1><p class="muted">3. ve 4. sınıf öğrencileri için bilgisayarınızda çalışan dijital eğitim platformu.</p></div></div>
    <div class="glass card lesson">
      <h2>Program uyumu</h2><p>3. sınıf dersleri <b>Türkiye Yüzyılı Maarif Modeli</b> öğretim programlarına, 4. sınıf dersleri 2026-2027 eğitim yılında yürürlükte olan <b>2018 öğretim programlarına</b> göre düzenlenmiştir. Kazanım kodu MEB kaynağından birebir doğrulanmamış olanlar sitede “doğrulanacak” etiketiyle gösterilir.</p>
      <h2>Videolar</h2><p>Konu videoları <b>tonguç 3. SINIF</b> YouTube kanalının 2026-2027 oynatma listelerinden seçilmiş ve her bağlantının gömülebilir olduğu kontrol edilmiştir. Videolar YouTube'un resmi gömme özelliğiyle (youtube-nocookie) gösterilir; kopyalanmaz, indirilmez. Tüm haklar kanal sahibine aittir. Videoların izlenmesi için internet bağlantısı gerekir.</p>
      <h2>Sorular ve anlatımlar</h2><p>Bütün sorular, ders anlatımları, sunumlar ve etkinlikler bu platform için özgün olarak yazılmıştır; ders kitaplarından soru kopyalanmamıştır. Her sorunun doğru cevabı, çözüm açıklaması, kazanımı ve zorluk düzeyi vardır.</p>
      <h2>Verileriniz</h2><p>Öğrenci profilleri, ilerleme ve sınav sonuçları yalnızca bu bilgisayardaki <b>OKUL\\VERİ\\kayitlar</b> klasöründe saklanır. İnternete, buluta veya başka bir yere gönderilmez.</p>
      <h2>MEB kaynakları</h2><ul>${[...new Map(units.map((u) => [u.sourceUrl, u])).values()].slice(0, 12).map((u) => `<li><a href="${esc(u.sourceUrl)}" target="_blank" rel="noopener" style="color:var(--aqua)">${esc(u.name)}</a></li>`).join('')}</ul>
    </div></div>`;
};
BB.routes['404'] = async (app) => {
  app.innerHTML = `<div class="wrap section"><div class="glass card empty"><img src="/assets/maskot.svg" alt=""><h2>Bu sayfa bulunamadı</h2><p>Aradığın konu henüz hazır olmayabilir.</p><a class="btn" href="#/">Ana sayfaya dön</a></div></div>`;
};

// ------------------------------------------------------------------ başlatma
function floaters() {
  const el = $('#floaters');
  const chars = ['1', '2', '3', '+', '×', 'A', 'B', 'Ç', '½', '?', '★', '7', '=', 'Ö'];
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span');
    s.textContent = chars[i % chars.length];
    s.style.left = Math.random() * 100 + '%';
    s.style.fontSize = 18 + Math.random() * 34 + 'px';
    s.style.animationDuration = 18 + Math.random() * 22 + 's';
    s.style.animationDelay = -Math.random() * 30 + 's';
    el.appendChild(s);
  }
}
function live() {
  try {
    const es = new EventSource('/api/olaylar');
    es.addEventListener('materyal', async (e) => {
      const d = JSON.parse(e.data);
      await BB.getMaterials(true);
      if (d.added?.length) BB.toast('Yeni materyal eklendi: ' + d.added.join(', '), 'good');
      if (/^#\/(materyaller|ders\/)/.test(location.hash)) BB.rerender();
    });
    es.addEventListener('icerik', async () => { await BB.loadCatalog(); BB.toast('İçerik güncellendi'); });
  } catch { /* yok */ }
}
(async () => {
  floaters();
  window.addEventListener('scroll', () => $('#topbar').classList.toggle('scrolled', scrollY > 10), { passive: true });
  $('#menuBtn').onclick = () => $('#nav').classList.toggle('open');
  $('#searchForm').onsubmit = (e) => { e.preventDefault(); const v = $('#searchInput').value.trim(); if (v) BB.go('#/ara?q=' + encodeURIComponent(v)); };
  document.addEventListener('keydown', (e) => { if (e.key === '/' && !e.target.closest('input,textarea,select')) { e.preventDefault(); $('#searchInput').focus(); } });
  try {
    await BB.loadCatalog();
    await BB.loadProgress();
  } catch (e) {
    $('#app').innerHTML = `<div class="wrap section"><div class="glass card empty"><h2>Sunucuya ulaşılamadı</h2><p>BASLAT.bat penceresinin açık olduğundan emin olun.</p></div></div>`;
    return;
  }
  live();
  route();
})();
