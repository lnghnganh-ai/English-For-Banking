{
/* ---------- tiện ích ---------- */
const KEY = 'fe-lab-v1';
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dayNo = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const rnd = n => Math.random() * n | 0;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hashStr = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const sshuffle = (a, seed) => { let t = hashStr(seed); const r = () => { t += 0x6D2B79F5; let x = t; x = Math.imul(x ^ x >>> 15, x | 1); x ^= x + Math.imul(x ^ x >>> 7, x | 61); return ((x ^ x >>> 14) >>> 0) / 4294967296; }; a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s ?? '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9$%' ]+/g, ' ').replace(/\s+/g, ' ').trim();
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const LET = 'ABCDEFGHIJ';
const canSay = 'speechSynthesis' in window;
const say = t => { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = .9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} };
const sayBtn = t => canSay ? `<button class="say ghost" data-act="say" data-t="${esc(t)}" aria-label="Nghe ${esc(t)}">Nghe</button>` : '';
const baseTerm = t => t.replace(/\s*\(.*?\)/g, '').trim();

/* ---------- dữ liệu ---------- */
const TOPICS = [], VOC = [];
for (const l of VOC_RAW.trim().split('\n')) {
  const s = l.trim(); if (!s) continue;
  if (s.startsWith('## ')) { const [k, t, src] = s.slice(3).split('|').map(x => x.trim()); TOPICS.push({k, t, src}); continue; }
  const [term, vi, ex] = s.split('|').map(x => x.trim());
  VOC.push({term, vi, ex, full: ABBR[term] || '', tp: TOPICS[TOPICS.length - 1].k});
}
const fullVi = v => v.full ? `${v.full} – ${v.vi}` : v.vi;
const VMAP = new Map(VOC.map(v => [v.term.toLowerCase(), v]));
const TMAP = Object.fromEntries(TOPICS.map(t => [t.k, t]));
/* Bản dịch tiếng Việt (vi.js): mỗi khối "## khóa" là danh sách dòng theo thứ tự câu */
const VI = {};
for (const [k, raw] of Object.entries(typeof VI_RAW === 'object' ? VI_RAW : {})) {
  VI[k] = {}; let cur = null;
  for (const l of raw.trim().split('\n')) { const s = l.trim(); if (!s) continue; if (s.startsWith('## ')) cur = VI[k][s.slice(3).trim()] = []; else if (cur) cur.push(s); }
}
const viMis = (what, n, m) => { if (n !== m) console.warn('Bản dịch lệch số câu:', what, n, '≠', m); };
for (const t of TOPICS) { const L = VI.voc?.[t.k] || [], vs = VOC.filter(v => v.tp === t.k); viMis('voc ' + t.k, L.length, vs.length); vs.forEach((v, i) => v.tr = L[i] || ''); }
function viP(s) { if (!s) return ''; const [t, why] = s.split(' — '); return `<p class="vtr"><b>Dịch:</b> ${esc(t)}${why ? `<br><b>Giải thích:</b> ${esc(why)}` : ''}</p>`; }
const viBox = s => s ? `<div class="vtr-box"><h3>Bản dịch tiếng Việt</h3>${s.split(' ¶ ').map(p => `<p>${esc(p)}</p>`).join('')}</div>` : '';

const RG = [], REO = [];
for (const l of (REO_RAW + '\n' + REO_RAW2).trim().split('\n')) {
  const s = l.trim(); if (!s) continue;
  if (s.startsWith('## ')) { const [k, t] = s.slice(3).split('|').map(x => x.trim()); RG.push({k, t, ids: []}); continue; }
  const g = RG[RG.length - 1], [c, a] = s.split(' // '), id = g.k + '-' + (g.ids.length + 1);
  REO.push({id, g: g.k, chunks: c.split(' / ').map(x => x.trim()).filter(Boolean), ans: a.split('||').map(x => x.trim())});
  g.ids.push(id);
}
function solve(it) {
  const words = norm(it.ans[0]).split(' '), cw = it.chunks.map(c => norm(c).split(' ').filter(Boolean));
  const used = cw.map(() => false), out = [];
  const dfs = p => {
    if (p === words.length) return out.length === cw.length;
    for (let i = 0; i < cw.length; i++) {
      if (used[i]) continue;
      if (cw[i].every((x, j) => words[p + j] === x)) { used[i] = true; out.push(i); if (dfs(p + cw[i].length)) return true; used[i] = false; out.pop(); }
    }
    return false;
  };
  return dfs(0) ? out.slice() : null;
}
for (const it of REO) { it.sol = solve(it); if (!it.sol) console.warn('Reorder không khớp đáp án:', it.id); }
for (const g of GAPS) { g.blanks = [...g.text.matchAll(/\[\[(.+?)\]\]/g)].map(m => m[1]); g.box = [...g.blanks, ...g.extra].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase())); }
for (const m of MATCH) m.order = m.fixed || sshuffle(m.pairs.map((_, i) => i), m.id);
const IDX = {};
REO.forEach(x => IDX[x.id] = {type: 'reorder', x});
GAPS.forEach(x => IDX[x.id] = {type: 'gap', x});
READS.forEach(x => IDX[x.id] = {type: 'reading', x});
MATCH.forEach(x => IDX[x.id] = {type: 'match', x});
/* Trắc nghiệm A–D: bộ Review Topics của lớp + các bộ GV soạn theo topic */
const MCQSETS = [{id: 'q-rev', tp: null, title: 'Review Topics (đề ôn của lớp)', src: 'Đề ôn của lớp', qs: MCQ.map(([q, opts, ans]) => ({q, opts, ans}))}];
{
  let cs = null;
  for (const l of (MCQ_RAW + '\n' + MCQ_RAW2).trim().split('\n')) {
    const s = l.trim(); if (!s) continue;
    if (s.startsWith('## ')) { const [k, t, tp, src] = s.slice(3).split('|').map(x => x.trim()); cs = {id: 'q-' + k, tp: tp || k, title: (tp ? '' : TMAP[k] ? TMAP[k].src + ' · ' : '') + t, src: src || 'GV soạn', qs: []}; MCQSETS.push(cs); continue; }
    const [q, right, ...ds] = s.split('|').map(x => x.trim());
    const opts = sshuffle([right, ...ds], q); cs.qs.push({q, opts, ans: opts.indexOf(right)});
  }
}
MCQSETS.forEach(x => IDX[x.id] = {type: 'mcq', x});
/* Xếp chữ cái: bộ của lớp + bộ tự tạo từ câu ví dụ của từng topic */
const letters = s => s.toLowerCase().replace(/[^a-z]/g, '');
function scramble(ans, seed) {
  return ans.split(/\s+/).map((w, k) => {
    const ch = [...letters(w)]; if (ch.length < 2 || new Set(ch).size < 2) return ch.join('').toUpperCase();
    let out = ch, n = 0;
    do out = sshuffle(ch, seed + '|' + k + '|' + n++); while (out.join('') === ch.join('') && n < 20);
    return out.join('').toUpperCase();
  }).join(' ');
}
const SPELLSETS = [];
{
  let cs = null;
  for (const l of SPELL_RAW.trim().split('\n')) {
    const s = l.trim(); if (!s) continue;
    if (s.startsWith('## ')) { const [k, t] = s.slice(3).split('|').map(x => x.trim()); cs = {id: 'sp-' + k, title: t, src: 'Quiz của lớp', qs: []}; SPELLSETS.push(cs); continue; }
    const [q, an] = s.split(' | '), ans = an.split('||').map(x => x.trim());
    cs.qs.push({q: q.trim(), ans, mix: scramble(ans[0], q)});
  }
  for (const t of TOPICS) {
    const qs = [];
    for (const v of VOC.filter(v => v.tp === t.k && v.term !== v.term.toUpperCase() && letters(v.term).length > 3)) {
      const base = v.term.replace(/^to /, '').replace(/ \(.*\)$/, '');
      const m = v.ex.match(new RegExp('\\b' + base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(s|es|d|ed|ing)?\\b', 'i'));
      if (!m) continue;
      qs.push({q: v.ex.replace(m[0], '___'), ans: [m[0]], mix: scramble(m[0], v.term), vi: v.vi, tr: v.tr});
    }
    if (qs.length) SPELLSETS.push({id: 'sp-' + t.k, title: t.src + ' · ' + t.t, src: 'GV soạn từ câu ví dụ', qs});
  }
}
SPELLSETS.forEach(x => IDX[x.id] = {type: 'spell', x});
/* Tìm và sửa lỗi sai */
const FIXSETS = [];
{
  let cs = null;
  for (const l of FIX_RAW.trim().split('\n')) {
    const s = l.trim(); if (!s) continue;
    if (s.startsWith('## ')) { const [k, t] = s.slice(3).split('|').map(x => x.trim()); cs = {id: 'fx-' + k, title: t, src: k === 'f1' ? 'Đề lớp + GV soạn' : 'GV soạn', qs: []}; FIXSETS.push(cs); continue; }
    const [q, an] = s.split(' | '), toks = [];
    let wrong = -1;
    for (const part of q.trim().split(/(\[[^\]]+\])/)) {
      if (part.startsWith('[')) { wrong = toks.length; toks.push(part.slice(1, -1)); } else toks.push(...part.split(' ').filter(Boolean));
    }
    cs.qs.push({toks, wrong, fix: an.split('||').map(x => x.trim())});
  }
}
FIXSETS.forEach(x => IDX[x.id] = {type: 'fix', x});
{
  for (const g of RG) { const L = VI.reo?.[g.k] || []; viMis('reo ' + g.k, L.length, g.ids.length); g.ids.forEach((id, i) => IDX[id].x.tr = L[i] || ''); }
  const mv = {...VI.mcq, ...VI.mcq2};
  for (const s of MCQSETS) { const L = mv[s.id.slice(2)] || []; viMis('mcq ' + s.id, L.length, s.qs.length); s.qs.forEach((q, i) => q.tr = L[i] || ''); }
  for (const s of SPELLSETS) { const L = VI.spell?.[s.id.slice(3)]; if (L) { viMis('spell ' + s.id, L.length, s.qs.length); s.qs.forEach((q, i) => q.tr = L[i] || ''); } }
  for (const s of FIXSETS) { const L = VI.fix?.[s.id.slice(3)] || []; viMis('fix ' + s.id, L.length, s.qs.length); s.qs.forEach((q, i) => q.tr = L[i] || ''); }
  for (const g of GAPS) g.tr = VI.gap?.[g.id]?.[0] || '';
  for (const x of READS) { const L = VI.read?.[x.id] || []; x.tr = L[0] || ''; x.trQ = L.slice(1); viMis('read ' + x.id, x.trQ.length, x.qs.length); }
  for (const m of MATCH) { const L = VI.match?.[m.id] || []; m.tr = L.map(s => s.split(' || ')); viMis('match ' + m.id, L.length, m.pairs.length); }
}

const TYPES = {
  vocab: {name: 'Từ vựng', hash: 'vocab', c: 5},
  mcq: {name: 'Trắc nghiệm A–D', hash: 'mcq', c: 2, list: MCQSETS},
  spell: {name: 'Xếp chữ cái', hash: 'spell', c: 3, list: SPELLSETS},
  fix: {name: 'Sửa lỗi sai', hash: 'fix', c: 1, list: FIXSETS},
  reorder: {name: 'Sắp xếp câu', hash: 'reorder', c: 1, list: REO},
  gap: {name: 'Điền từ vào đoạn văn', hash: 'gapfill', c: 2, list: GAPS},
  reading: {name: 'Reading True/False', hash: 'reading', c: 3, list: READS},
  match: {name: 'Matching responses', hash: 'matching', c: 4, list: MATCH},
};
const SKILLS = ['mcq', 'spell', 'fix', 'reorder', 'gap', 'reading', 'match'];

/* ---------- lưu tiến độ (chỉ trên trình duyệt này) ---------- */
const DEF = () => ({v: {}, it: {}, sk: {}, mist: {}, exams: [], examDate: '', cur: null, log: {}});
let S;
try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = DEF(); }
let canSave = true;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { canSave = false; } };
const markDay = () => { const d = dayNo(); S.log[d] = (S.log[d] || 0) + 1; };
function rec(type, id, ok, tot) {
  const k = S.sk[type] || (S.sk[type] = {ok: 0, tot: 0}); k.ok += ok; k.tot += tot;
  if (id) {
    const p = S.it[id] || {best: 0, n: 0}; p.n++; p.last = ok / tot; p.best = Math.max(p.best, ok / tot); S.it[id] = p;
    if (ok < tot) S.mist[id] = {type, ts: Date.now(), s: ok + '/' + tot}; else delete S.mist[id];
  }
  markDay(); save();
}
function streak() { let d = dayNo(), n = 0; if (!S.log[d]) d--; while (S.log[d]) { n++; d--; } return n; }

const INT = [0, 1, 2, 4, 8, 16];
function gradeWord(t, good) {
  const c = S.v[t] || {b: 0, ok: 0, ng: 0};
  if (good) { c.b = Math.min(5, c.b + 1); c.ok++; } else { c.b = 0; c.ng++; }
  c.due = dayNo() + INT[c.b]; S.v[t] = c;
}
const level = t => { const c = S.v[t]; if (!c) return ['Mới', '']; if (c.b >= 4) return ['Đã thuộc', 'ok']; if (c.b === 0) return ['Cần ôn', 'bad']; return ['Đang học · mức ' + c.b, '']; };

/* ---------- trạng thái giao diện ---------- */
const UI = {vocab: {tab: 'cards', tp: 'all', fc: null, qz: null, qm: 'en', q: ''}, reorder: null, mcq: null, spell: null, fix: null, gap: null, reading: null, match: null, confirm: false, lastGap: null};
const ROUTES = [['home', 'Tổng quan'], ['vocab', 'Từ vựng'], ['mcq', 'Trắc nghiệm'], ['reorder', 'Sắp xếp câu'], ['spell', 'Xếp chữ'], ['fix', 'Sửa lỗi'], ['gapfill', 'Điền từ'], ['reading', 'Reading T/F'], ['matching', 'Matching'], ['exam', 'Thi thử'], ['mistakes', 'Sổ lỗi']];
let cur = '', timer = 0;
const rr = () => render(true);
function render(keep) {
  const h = location.hash.slice(1), r = ROUTES.some(x => x[0] === h) ? h : 'home';
  if (r !== cur) { cur = r; keep = false; }
  clearInterval(timer);
  $('#nav-top').innerHTML = ROUTES.map(([k, l]) => `<a href="#${k}"${k === r ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  const y = scrollY;
  V[r]($('#view'));
  if (!keep) scrollTo(0, 0); else scrollTo(0, y);
  document.documentElement.style.setProperty('--hdr', $('header.top').offsetHeight + 'px');
}
addEventListener('hashchange', () => render());
const go = h => { if (location.hash.slice(1) === h) render(); else location.hash = h; };
const tipsHTML = (k, open) => `<details class="tips"${open ? ' open' : ''}><summary>Mẹo làm bài của giáo viên</summary><ul>${TIPS[k].map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>`;

/* ---------- các thành phần bài tập (dùng chung cho luyện tập và thi thử) ---------- */
function newReoAns(it) {
  let o = shuffle(it.chunks.map((_, i) => i)), n = 0;
  while (it.sol && o.join() === it.sol.join() && n++ < 5) o = shuffle(o);
  return {order: o, pick: []};
}
const reoText = (it, a) => a.pick.map(i => it.chunks[i]).join(' ');
const reoOk = (it, a) => a.pick.length === it.chunks.length && it.ans.some(x => norm(x) === norm(reoText(it, a)));
// Vị trí mảnh đầu tiên bị đặt sai (so với mọi đáp án được chấp nhận)
function reoFirstWrong(it, a) {
  const ans = it.ans.map(x => ' ' + norm(x) + ' ');
  let txt = ' ';
  for (let k = 0; k < a.pick.length; k++) { txt += norm(it.chunks[a.pick[k]]) + ' '; if (!ans.some(x => x.startsWith(txt))) return k; }
  return a.pick.length;
}
function htmlReo(it, a, show, no) {
  const ok = show && reoOk(it, a), pool = a.order.filter(i => !a.pick.includes(i));
  const bad = show && !ok ? reoFirstWrong(it, a) : -1;
  const chip = (i, on) => `<button class="chip${on ? ' on' : ''}${on && bad >= 0 ? (a.pick.indexOf(i) >= bad ? ' bad' : ' good') : ''}" data-act="${on ? 'unpick' : 'pick'}" data-id="${it.id}" data-c="${i}"${show ? ' disabled' : ''}>${esc(it.chunks[i])}</button>`;
  return `<div class="reo${show ? (ok ? ' is-ok' : ' is-bad') : ''}">
    ${no ? `<div class="head"><span class="qno">${no}.</span><span class="muted small">${esc(it.chunks.join(' / '))}</span></div>` : ''}
    <div class="line" aria-label="Câu bạn đang ghép">${a.pick.length ? a.pick.map(i => chip(i, true)).join('') : '<span class="muted small">Bấm lần lượt các mảnh bên dưới để ghép câu. Bấm vào mảnh đã chọn để bỏ ra.</span>'}</div>
    ${pool.length ? `<div class="pool">${pool.map(i => chip(i, false)).join('')}</div>` : ''}
    ${show ? (ok ? `<p class="fb good">Chính xác: ${esc(reoText(it, a))}</p>` : `<p class="fb badc">Bạn ghép: ${esc(reoText(it, a) || '(chưa làm)')}</p>${bad >= a.pick.length ? `<p class="fb">Bạn chưa ghép hết các mảnh.</p>` : a.pick.length ? `<p class="fb">${bad > 0 ? `Đúng đến “${esc(it.chunks[a.pick[bad - 1]])}”, ` : ''}bắt đầu sai từ mảnh <b class="badw">“${esc(it.chunks[a.pick[bad]] ?? '')}”</b> (các mảnh tô đỏ).</p>` : ''}<p class="fb">Đáp án: <b>${esc(it.ans[0])}</b>${it.ans.length > 1 ? ` <span class="muted">(chấp nhận: ${esc(it.ans.slice(1).join(' / '))})</span>` : ''}</p>`) : ''}${show ? viP(it.tr) : ''}
  </div>`;
}

const gradeGap = (g, a) => g.blanks.filter((w, i) => norm(a[i]) === norm(w)).length;
function boxHTML(g, a, show) {
  const used = new Set(Object.values(a).map(norm));
  return `<div class="box" id="box-${g.id}" aria-label="Hộp từ">${g.box.map(w => `<button class="chip${used.has(norm(w)) ? ' used' : ''}" data-act="gchip" data-id="${g.id}" data-w="${esc(w)}"${show ? ' disabled' : ''}>${esc(w)}</button>`).join('')}</div>`;
}
function htmlGap(g, a, show, start = 1) {
  let k = 0;
  const body = g.text.split('\n').map(p => `<p>${esc(p).replace(/\[\[(.+?)\]\]/g, (m, w) => {
    const i = k++, v = a[i] || '', ok = norm(v) === norm(w), n = start + i;
    return `<span class="blank${show ? (ok ? ' ok' : ' bad') : ''}"><span class="n">(${n})</span><input id="g-${g.id}-${i}" data-g="${g.id}" data-i="${i}" value="${esc(v)}"${show ? ' disabled' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Chỗ trống ${n}">${show && !ok ? `<span class="ans">${w}</span>` : ''}</span>`;
  })}</p>`).join('');
  return `<div class="stack">${boxHTML(g, a, show)}<article class="passage"><h3>${esc(g.title)}</h3>${body}</article>${show ? viBox(g.tr) : ''}</div>`;
}
function gapChip(g, w, a) {
  const keyW = norm(w);
  const has = Object.keys(a).find(i => norm(a[i]) === keyW);
  if (has !== undefined) { delete a[has]; return +has; }
  let i = UI.lastGap && UI.lastGap.id === g.id && !a[UI.lastGap.i] ? UI.lastGap.i : g.blanks.findIndex((_, j) => !a[j]);
  if (i < 0 || i == null) i = UI.lastGap && UI.lastGap.id === g.id ? UI.lastGap.i : 0;
  a[i] = w;
  const nx = g.blanks.findIndex((_, j) => !a[j]);
  UI.lastGap = {id: g.id, i: nx < 0 ? i : nx};
  return nx;
}

const gradeRead = (r, a) => r.qs.filter((q, i) => a[i] === q[1]).length;
function htmlRead(r, a, show, start = 1) {
  return `<div class="rd"><article class="passage"><h3>${esc(r.title)}</h3>${r.text.split('\n').map(p => `<p>${esc(p)}</p>`).join('')}</article>${show ? viBox(r.tr) : ''}
  <ol class="tf" start="${start}">${r.qs.map(([q, ans, why], i) => {
    const v = a[i], st = show ? (v === ans ? ' class="ok"' : ' class="bad"') : '';
    return `<li${st}><p>${esc(q)}</p><div class="tfb">${[[true, 'True'], [false, 'False']].map(([val, l]) => `<button data-act="tf" data-id="${r.id}" data-i="${i}" data-v="${val ? 1 : 0}" aria-pressed="${v === val}"${show ? ' disabled' : ''}${show && val === ans ? ' class="right"' : ''}>${l}</button>`).join('')}</div>${show ? `<p class="why"><b>${v === ans ? 'Đúng' : 'Sai'}</b> · Đáp án ${ans ? 'TRUE' : 'FALSE'}. ${esc(why)}</p>${viP(r.trQ?.[i])}` : ''}</li>`;
  }).join('')}</ol></div>`;
}

const gradeMatch = (m, a) => m.pairs.filter((p, i) => a[i] === m.order.indexOf(i)).length;
function htmlMatch(m, a, show, start = 1) {
  const used = new Set(Object.values(a));
  return `<div class="mt"><ol class="mq" start="${start}">${m.pairs.map(([q, , why], i) => {
    const right = m.order.indexOf(i), v = a[i], st = show ? (v === right ? ' class="ok"' : ' class="bad"') : '';
    return `<li${st}><p>${esc(q)}</p><label class="pick">Chọn <select id="m-${m.id}-${i}" data-m="${m.id}" data-i="${i}"${show ? ' disabled' : ''}><option value="">–</option>${m.order.map((_, L) => `<option value="${L}"${v === L ? ' selected' : ''}>${LET[L]}</option>`).join('')}</select></label>${show ? `<p class="why"><b>${v === right ? 'Đúng' : 'Sai'}</b> · Đáp án ${LET[right]}. ${esc(why)}</p>${m.tr?.[i] ? `<p class="vtr"><b>Dịch:</b> ${esc(m.tr[i][0])}<br><b>→</b> ${esc(m.tr[i][1] || '')}</p>` : ''}` : ''}</li>`;
  }).join('')}</ol>
  <div class="mr"><h3>Responses</h3><ol class="letters">${m.order.map((pi, L) => `<li${used.has(L) ? ' class="used"' : ''}><b>${LET[L]}.</b> ${esc(m.pairs[pi][1])}</li>`).join('')}</ol></div></div>`;
}

/* sự kiện dùng chung */
function compClick(e, getA, after) {
  const b = e.target.closest('[data-act]'); if (!b) return false;
  const {act, id} = b.dataset;
  if (act === 'pick' || act === 'unpick') { const a = getA(id), c = +b.dataset.c; if (act === 'pick') a.pick.push(c); else a.pick.splice(a.pick.indexOf(c), 1); after(); return true; }
  if (act === 'fxw') { const a = getA(id), i = +b.dataset.i; a[i] = {...(a[i] || {}), w: +b.dataset.w}; after(); const f = document.getElementById(`fx-${id}-${i}`); if (f) f.focus({preventScroll: true}); return true; }
  if (act === 'mc') { getA(id)[+b.dataset.i] = +b.dataset.v; after(); return true; }
  if (act === 'tf') { getA(id)[+b.dataset.i] = b.dataset.v === '1'; after(); return true; }
  if (act === 'gchip') {
    const nx = gapChip(IDX[id].x, b.dataset.w, getA(id)); after();
    const f = document.getElementById(`g-${id}-${nx}`); if (f && nx >= 0) f.focus({preventScroll: true});
    return true;
  }
  if (act === 'say') { say(b.dataset.t); return true; }
  return false;
}
function compInput(e, getA, onSave) {
  const t = e.target;
  if (t.dataset.sp) { const a = getA(t.dataset.sp); if (t.value.trim()) a[+t.dataset.i] = t.value; else delete a[+t.dataset.i]; return true; }
  if (t.dataset.fx) { const a = getA(t.dataset.fx), i = +t.dataset.i; a[i] = {...(a[i] || {}), t: t.value}; return true; }
  if (t.dataset.g) { const a = getA(t.dataset.g); if (t.value.trim()) a[+t.dataset.i] = t.value; else delete a[+t.dataset.i]; const box = document.getElementById('box-' + t.dataset.g); if (box) box.outerHTML = boxHTML(IDX[t.dataset.g].x, a, false); onSave && onSave(); return true; }
  return false;
}
function compChange(e, getA, after) {
  const t = e.target;
  if (t.dataset.m) { const a = getA(t.dataset.m); if (t.value === '') delete a[+t.dataset.i]; else a[+t.dataset.i] = +t.value; after(); return true; }
  return false;
}
document.addEventListener('focusin', e => { const t = e.target; if (t.dataset && t.dataset.g) UI.lastGap = {id: t.dataset.g, i: +t.dataset.i}; });

/* ---------- TỔNG QUAN ---------- */
function vHome(el) {
  const d = dayNo();
  const due = VOC.filter(v => S.v[v.term] && S.v[v.term].due <= d).length;
  const fresh = VOC.filter(v => !S.v[v.term]).length;
  const mastered = VOC.filter(v => (S.v[v.term]?.b || 0) >= 4).length;
  const st = k => S.sk[k] || {ok: 0, tot: 0};
  const acc = k => st(k).tot ? st(k).ok / st(k).tot : null;
  let days = null;
  if (S.examDate) { const [y, m, dd] = S.examDate.split('-').map(Number); days = Math.round(Date.UTC(y, m - 1, dd) / 864e5) - d; }
  const tried = SKILLS.filter(k => st(k).tot >= 3), untried = SKILLS.filter(k => !st(k).tot);
  const weak = tried.slice().sort((a, b) => acc(a) - acc(b))[0];
  const nm = Object.keys(S.mist).length;
  const steps = [];
  if (due || fresh) steps.push({t: due ? `Ôn ${due} thẻ đến hạn${fresh ? ' + học thẻ mới' : ''}` : 'Học thẻ từ vựng mới', s: 'Từ vựng · khoảng 10 phút', h: 'vocab'});
  if (weak && acc(weak) < .85) steps.push({t: `Luyện thêm: ${TYPES[weak].name}`, s: `Đang đúng ${Math.round(acc(weak) * 100)}%, thấp nhất trong các dạng · 10 phút`, h: TYPES[weak].hash});
  if (untried.length) steps.push({t: `Làm quen dạng ${TYPES[untried[0]].name}`, s: 'Bạn chưa làm dạng này lần nào · 10 phút', h: TYPES[untried[0]].hash});
  if (nm) steps.push({t: `Làm lại ${nm} bài trong Sổ lỗi`, s: 'Sửa đúng chỗ sai là cách lên điểm nhanh nhất', h: 'mistakes'});
  if (!untried.length || (days !== null && days <= 7)) steps.push({t: 'Làm một đề thi thử 60 phút', s: 'Bấm giờ, không xem mẹo, chấm điểm tự động', h: 'exam'});
  if (steps.length < 3) steps.push({t: 'Trộn 10 câu sắp xếp', s: 'Ưu tiên câu chưa làm hoặc từng sai', h: 'reorder'});

  let note;
  const anyWork = SKILLS.some(k => st(k).tot) || Object.keys(S.v).length;
  if (!anyWork) note = 'Chào bạn! Mình là giáo viên kèm của bạn. Bắt đầu nhẹ nhàng: 10 thẻ từ vựng Topic 1, rồi thử 5 câu sắp xếp. Mỗi ngày 30 phút đều đặn hiệu quả hơn học dồn 3 tiếng trước hôm thi.';
  else if (days !== null && days >= 0 && days <= 3) note = `Còn ${days} ngày. Giai đoạn nước rút: mỗi ngày một đề thi thử, sau đó chỉ làm lại Sổ lỗi và ôn thẻ "Cần ôn". Không học từ mới nữa.`;
  else if (weak && acc(weak) < .7) note = `Dạng ${TYPES[weak].name} đang kéo điểm xuống (${Math.round(acc(weak) * 100)}%). Đọc kỹ "Mẹo làm bài" ở trang đó trước khi làm tiếp, rồi làm lại các bài sai trong Sổ lỗi.`;
  else if (untried.length) note = `Bạn đã bắt đầu tốt. Hãy thử cả ${untried.map(k => TYPES[k].name).join(', ')} để mình biết điểm mạnh, điểm yếu của bạn.`;
  else note = `Các dạng đều ổn. Giữ nhịp: ôn thẻ đến hạn mỗi ngày và làm đề thi thử 2 lần/tuần. Mục tiêu là đạt từ 8/10 trở lên ở đề thi thử.`;

  const tiles = [
    {k: 'vocab', num: `${mastered}<small style="font-size:17px">/${VOC.length}</small>`, sub: `${Object.keys(S.v).length} từ đã học · ${due} thẻ đến hạn`, p: pct(mastered, VOC.length)},
    ...SKILLS.map(k => { const L = TYPES[k].list, dn = L.filter(x => S.it[x.id]).length; return {k, num: `${dn}<small style="font-size:17px">/${L.length}</small>`, sub: st(k).tot ? `Đúng ${pct(st(k).ok, st(k).tot)}% (${st(k).ok}/${st(k).tot} câu)` : 'Chưa làm', p: pct(dn, L.length)}; }),
  ];
  const best = S.exams.length ? Math.max(...S.exams.map(x => x.ok / x.tot * 10)) : null;
  el.innerHTML = `<div class="wrap stack">
  <section class="hero">
    <div>
      <h1>Ôn thi English for Banking &amp; Finance</h1>
      <p class="lead">${VOC.length} thuật ngữ theo topic, ${MCQSETS.reduce((s, x) => s + x.qs.length, 0)} câu trắc nghiệm A–D, ${SPELLSETS.reduce((s, x) => s + x.qs.length, 0)} câu xếp chữ, ${FIXSETS.reduce((s, x) => s + x.qs.length, 0)} câu sửa lỗi, ${REO.length} câu sắp xếp, ${GAPS.length} đoạn điền từ, ${READS.length} bài Reading, ${MATCH.length} bộ Matching và đề thi thử chấm điểm tự động.</p>
      <div class="count">
        ${days !== null ? `<div><div class="big">${days >= 0 ? days : 0}</div><div class="small">${days > 0 ? 'ngày nữa thi' : days === 0 ? 'Hôm nay thi, chúc bạn may mắn!' : 'đã qua ngày thi'}</div></div>` : ''}
        <label class="sel">Ngày thi <input type="date" id="exam-date" value="${esc(S.examDate)}"></label>
        <div class="small"><b>${streak()}</b> ngày học liên tiếp${best !== null ? ` · thi thử tốt nhất <b>${best.toFixed(1)}/10</b>` : ''}</div>
      </div>
    </div>
    <div class="plan">
      <h2>Buổi học hôm nay</h2>
      <ol>${steps.slice(0, 4).map(s => `<li><a href="#${s.h}"><span><b>${esc(s.t)}</b><span>${esc(s.s)}</span></span><span aria-hidden="true">›</span></a></li>`).join('')}</ol>
    </div>
  </section>
  <p class="note"><b>Giáo viên:</b> ${esc(note)}</p>
  <section class="grid">${tiles.map(t => `<a class="tile t${TYPES[t.k].c}" href="#${TYPES[t.k].hash}"><span class="lbl">${TYPES[t.k].name}</span><span class="num">${t.num}</span><span class="sub">${esc(t.sub)}</span><span class="bar"><i style="width:${t.p}%"></i></span></a>`).join('')}
    <a class="tile t1" href="#exam"><span class="lbl">Thi thử</span><span class="num">${S.exams.length}<small style="font-size:17px"> đề</small></span><span class="sub">${best !== null ? `Tốt nhất ${best.toFixed(1)}/10 · gần nhất ${(S.exams[S.exams.length - 1].ok / S.exams[S.exams.length - 1].tot * 10).toFixed(1)}/10` : 'Làm khi đã thử đủ 4 dạng'}</span><span class="bar"><i style="width:${best !== null ? best * 10 : 0}%"></i></span></a>
  </section>
  <section class="panel stack">
    <h2>Cách học hiệu quả nhất với trang này</h2>
    <div class="grid small">
      <div><b>1. Từ vựng mỗi ngày.</b> Thẻ ghi nhớ tự giãn lịch ôn (1 → 2 → 4 → 8 → 16 ngày). Từ bạn chọn sai trong trắc nghiệm sẽ quay lại hàng ôn.</div>
      <div><b>2. Luyện từng dạng.</b> Mỗi dạng có mẹo làm bài, chấm ngay và giải thích vì sao đúng/sai, kèm câu trích dẫn trong bài đọc.</div>
      <div><b>3. Sửa lỗi.</b> Bài làm chưa đủ điểm vào Sổ lỗi. Làm lại đúng hết thì bài tự rời sổ.</div>
      <div><b>4. Thi thử.</b> 60 phút, 4 phần như đề thật, câu hỏi bốc ngẫu nhiên, ưu tiên câu bạn chưa gặp.</div>
    </div>
    ${canSave ? '' : '<p class="tag bad">Trình duyệt này đang chặn lưu dữ liệu, nên tiến độ sẽ mất khi đóng trang.</p>'}
    <p class="muted small">Tiến độ được lưu trên trình duyệt của thiết bị này. Học trên máy khác sẽ bắt đầu lại từ đầu.</p>
  </section></div>`;
  el.onchange = e => { if (e.target.id === 'exam-date') { S.examDate = e.target.value; save(); rr(); } };
  el.onclick = null; el.oninput = null;
}

/* ---------- TỪ VỰNG ---------- */
function vocPool() { const u = UI.vocab; return VOC.filter(v => u.tp === 'all' || v.tp === u.tp); }
const batchN = () => S.batch && S.batch !== 'all' ? +S.batch : Infinity;
function fcBuild(mode) {
  const u = UI.vocab, d = dayNo(), pool = vocPool();
  let q;
  const mix = u.tp === 'all' ? shuffle : x => x; // Tất cả topic: xáo trộn; chọn 1 topic: giữ thứ tự
  if (mode === 'all') q = mix(pool);
  else if (mode === 'weak') q = shuffle(VOC.filter(v => S.v[v.term] && S.v[v.term].b <= 1 && S.v[v.term].ng));
  else q = [...mix(pool.filter(v => S.v[v.term] && S.v[v.term].due <= d)), ...mix(pool.filter(v => !S.v[v.term])).slice(0, batchN())];
  u.fc = {q: q.map(v => v.term), flip: false, ok: 0, ng: 0, mode};
}
function fcHTML() {
  const u = UI.vocab; if (!u.fc) fcBuild();
  const f = u.fc;
  if (!f.q.length) return `<div class="panel empty stack" style="align-items:center"><h2>Xong thẻ của buổi này</h2><p class="muted">Nhớ ${f.ok} · Chưa nhớ ${f.ng}. Các thẻ đã thuộc sẽ quay lại đúng ngày cần ôn.</p><div class="row" style="justify-content:center"><button class="primary" data-act="fcnew">Học tiếp thẻ mới</button><button data-act="fcall">Ôn toàn bộ topic này</button></div></div>`;
  const v = VMAP.get(f.q[0].toLowerCase()), [lv, cls] = level(v.term), base = baseTerm(v.term);
  const re = new RegExp('\\b(' + esc(base).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\w*)', 'i');
  return `<div class="fc">
    <div class="row between small"><span>Còn <b>${f.q.length}</b> thẻ · Nhớ ${f.ok} · Chưa nhớ ${f.ng}</span><span class="tag ${cls}">${lv}</span></div>
    <button class="card" data-act="flip" aria-label="Lật thẻ">
      <span class="tag">${esc(TMAP[v.tp].src)} · ${esc(TMAP[v.tp].t)}</span>
      <span class="term">${esc(v.term)}</span>${v.full ? `<span class="full">${esc(v.full)}</span>` : ''}
      ${f.flip ? `<span class="vi">${esc(v.vi)}</span><span class="ex">${esc(v.ex).replace(re, '<mark>$1</mark>')}</span>${v.tr ? `<span class="extr">${esc(v.tr)}</span>` : ''}` : '<span class="muted small">Tự nhớ nghĩa trong đầu, rồi bấm để lật thẻ (phím cách)</span>'}
    </button>
    <div class="row" style="justify-content:center">${sayBtn(base)}
      ${f.flip ? `<button data-act="fcno">Chưa nhớ <span class="muted small">(1)</span></button><button class="primary" data-act="fcyes">Nhớ rồi <span class="small">(2)</span></button>` : `<button class="primary" data-act="flip">Lật thẻ</button>`}
    </div></div>`;
}
function qzBuild() {
  const u = UI.vocab, m = u.qm;
  let qs;
  if (m === 'def') {
    const all = MCQSETS.flatMap(s => s.qs.map(q => ({...q, tp: s.tp}))), p = all.filter(q => u.tp === 'all' || q.tp === u.tp);
    qs = shuffle(p.length ? p : all).slice(0, batchN()).map(q => ({text: q.q, opts: q.opts, ans: q.ans, paper: true, tr: q.tr}));
  }
  else {
    let pool = vocPool(); const big = pool.length >= 6 ? pool : VOC;
    qs = shuffle(pool).slice(0, batchN()).map(v => {
      const ds = shuffle(big.filter(x => x.term !== v.term && x.vi !== v.vi)).slice(0, 3);
      const opts = shuffle([v, ...ds]), ans = opts.indexOf(v), base = baseTerm(v.term);
      let mm = m, text;
      if (m === 'cl') {
        const re = new RegExp('\\b' + base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\w*', 'i');
        if (!base.includes('/') && re.test(v.ex)) text = v.ex.replace(re, '_____'); else mm = 'en';
      }
      if (mm === 'en') return {text: v.term, sub: 'Nghĩa đúng là?', opts: opts.map(x => x.vi), ans, term: v.term};
      if (mm === 'vi') return {text: v.vi, sub: 'Thuật ngữ tiếng Anh là?', opts: opts.map(x => x.term), ans, term: v.term};
      return {text, sub: 'Chọn từ điền vào chỗ trống', opts: opts.map(x => x.term), ans, term: v.term, paper: true, tr: v.tr};
    });
  }
  u.qz = {qs, i: 0, pick: null, ok: 0, wrong: []};
}
function qzHTML() {
  const u = UI.vocab; if (!u.qz) qzBuild();
  const z = u.qz, modes = [['en', 'Từ → nghĩa'], ['vi', 'Nghĩa → từ'], ['cl', 'Điền vào câu ví dụ'], ['def', 'Câu hỏi định nghĩa A–D']];
  const sel = `<label class="sel">Kiểu câu hỏi <select id="qz-mode">${modes.map(([k, l]) => `<option value="${k}"${u.qm === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>`;
  if (z.i >= z.qs.length) return `${sel}<div class="panel stack"><h2>Kết quả: ${z.ok}/${z.qs.length}</h2>
    <p>${z.ok === z.qs.length ? 'Tuyệt vời, không sai câu nào.' : z.ok >= z.qs.length * .8 ? 'Tốt lắm. Xem lại vài từ sai bên dưới nhé.' : 'Cần ôn thêm. Các từ sai đã được đưa về hàng "Cần ôn" trong Thẻ ghi nhớ.'}</p>
    ${z.wrong.length ? `<ul>${z.wrong.map(w => `<li>${esc(w)}</li>`).join('')}</ul>` : ''}
    <div class="row"><button class="primary" data-act="qznew">Làm lượt mới</button>${z.wrong.length && u.qm !== 'def' ? '<button data-act="weakcards">Ôn ngay các từ sai</button>' : ''}</div></div>`;
  const q = z.qs[z.i], done = z.pick !== null;
  return `${sel}<div class="panel stack" style="max-width:860px">
    <div class="row between small"><span>Câu ${z.i + 1}/${z.qs.length}</span><span>Đúng ${z.ok}</span></div>
    <div class="bar prog"><i style="width:${pct(z.i, z.qs.length)}%"></i></div>
    ${q.sub ? `<p class="muted small">${q.sub}</p>` : ''}
    <p class="qtext${q.paper ? ' paper' : ''}">${esc(q.text)}</p>
    <div class="opts">${q.opts.map((o, i) => `<button data-act="qzpick" data-i="${i}"${done ? ' disabled' : ''} class="${done && i === q.ans ? 'right' : done && i === z.pick ? 'wrong' : ''}">${LET[i]}. ${esc(o)}</button>`).join('')}</div>
    ${done ? `<div class="row between"><p class="fb ${z.pick === q.ans ? 'good' : 'badc'}">${z.pick === q.ans ? 'Chính xác!' : 'Chưa đúng. Đáp án: ' + LET[q.ans] + '. ' + esc(q.opts[q.ans])}${q.term ? ` <span class="muted">· ${esc(q.term)}: ${esc(fullVi(VMAP.get(q.term.toLowerCase())))}</span>` : ''}</p><button class="primary" data-act="qznext">${z.i + 1 < z.qs.length ? 'Câu tiếp' : 'Xem kết quả'}</button></div>${viP(q.tr)}` : ''}
  </div>`;
}
function rowsHTML() {
  const u = UI.vocab, q = norm(u.q);
  const rows = vocPool().filter(v => !q || norm(v.term).includes(q) || norm(v.full).includes(q) || v.vi.toLowerCase().includes(u.q.toLowerCase().trim()));
  if (!rows.length) return `<tr><td colspan="4" class="muted">Không tìm thấy từ nào.</td></tr>`;
  return rows.map(v => { const [lv, c] = level(v.term); return `<tr><td data-l="Từ"><b>${esc(v.term)}</b> ${sayBtn(baseTerm(v.term))}${v.full ? `<br><span class="full">${esc(v.full)}</span>` : ''}</td><td data-l="Nghĩa">${esc(v.vi)}</td><td data-l="Ví dụ" class="ex">${esc(v.ex)}</td><td data-l="Mức"><span class="tag ${c}">${lv}</span></td></tr>`; }).join('');
}
function vVocab(el) {
  const u = UI.vocab;
  const tabs = [['cards', 'Thẻ ghi nhớ'], ['quiz', 'Trắc nghiệm'], ['list', 'Danh sách từ']];
  const topt = `<option value="all">Tất cả topic (${VOC.length} từ)</option>` + TOPICS.map(t => `<option value="${t.k}"${u.tp === t.k ? ' selected' : ''}>${esc(t.src)} · ${esc(t.t)} (${VOC.filter(v => v.tp === t.k).length})</option>`).join('');
  const body = u.tab === 'cards' ? fcHTML() : u.tab === 'quiz' ? qzHTML() : `<div class="stack"><input id="voc-q" type="search" placeholder="Tìm theo từ tiếng Anh hoặc nghĩa tiếng Việt" value="${esc(u.q)}" style="max-width:520px"><div class="scroll panel" style="padding:4px 10px"><table class="stack-t"><thead><tr><th>Từ</th><th>Nghĩa</th><th>Ví dụ</th><th>Mức</th></tr></thead><tbody id="voc-rows">${rowsHTML()}</tbody></table></div></div>`;
  el.innerHTML = `<div class="wrap stack">
    <div class="row between"><h1>Từ vựng</h1><div class="row"><label class="sel">Topic <select id="voc-topic">${topt}</select></label>${u.tab !== 'list' ? `<label class="sel">Số từ mỗi lượt <select id="voc-batch">${[['10','10'],['20','20'],['50','50'],['all','Tất cả']].map(([k, l]) => `<option value="${k}"${(S.batch || 'all') === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>` : ''}</div></div>
    <div class="seg">${tabs.map(([k, l]) => `<button data-act="vtab" data-k="${k}" aria-pressed="${u.tab === k}">${l}</button>`).join('')}</div>
    ${body}
    ${tipsHTML('vocab')}</div>`;
  el.onchange = e => {
    if (e.target.id === 'voc-topic') { u.tp = e.target.value; u.fc = null; u.qz = null; rr(); }
    if (e.target.id === 'voc-batch') { S.batch = e.target.value; save(); u.fc = null; u.qz = null; rr(); }
    if (e.target.id === 'qz-mode') { u.qm = e.target.value; u.qz = null; rr(); }
  };
  el.oninput = e => { if (e.target.id === 'voc-q') { u.q = e.target.value; $('#voc-rows').innerHTML = rowsHTML(); } };
  el.onclick = e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act, f = u.fc, z = u.qz;
    if (a === 'say') return say(b.dataset.t);
    if (a === 'vtab') { u.tab = b.dataset.k; return rr(); }
    if (a === 'flip') { f.flip = !f.flip; return rr(); }
    if (a === 'fcyes' || a === 'fcno') {
      const t = f.q.shift(), good = a === 'fcyes'; gradeWord(t, good); rec('vocab', null, good ? 1 : 0, 1);
      if (good) f.ok++; else { f.ng++; f.q.splice(Math.min(3, f.q.length), 0, t); }
      f.flip = false; return rr();
    }
    if (a === 'fcnew') { fcBuild(); return rr(); }
    if (a === 'fcall') { fcBuild('all'); return rr(); }
    if (a === 'qzpick') {
      z.pick = +b.dataset.i; const q = z.qs[z.i], good = z.pick === q.ans;
      if (good) z.ok++; else z.wrong.push(q.term ? `${q.term}: ${fullVi(VMAP.get(q.term.toLowerCase()))}` : `${q.text} → ${q.opts[q.ans]}`);
      if (q.term) gradeWord(q.term, good);
      rec('vocab', null, good ? 1 : 0, 1); return rr();
    }
    if (a === 'qznext') { z.i++; z.pick = null; return rr(); }
    if (a === 'qznew') { u.qz = null; return rr(); }
    if (a === 'weakcards') { u.tab = 'cards'; fcBuild('weak'); return rr(); }
  };
}
addEventListener('keydown', e => {
  if (cur !== 'vocab' || UI.vocab.tab !== 'cards' || !UI.vocab.fc || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  const f = UI.vocab.fc; if (!f.q.length) return;
  if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); f.flip = !f.flip; rr(); }
  else if (f.flip && (e.key === '1' || e.key === '2')) { const b = document.querySelector(`[data-act="${e.key === '2' ? 'fcyes' : 'fcno'}"]`); b && b.click(); }
});

/* ---------- SẮP XẾP CÂU ---------- */
function startRo(ids, title) { UI.reorder = {ids, title, i: 0, a: newReoAns(IDX[ids[0]].x), show: false, res: [], hints: 0}; }
function vReorder(el) {
  const u = UI.reorder;
  if (!u) {
    el.innerHTML = `<div class="wrap stack">
      <div class="row between"><div><h1>Sắp xếp câu</h1><p class="muted">Reorder the given words to make meaningful sentences or questions.</p></div>
      <button class="primary" data-act="mix">Trộn 10 câu (ưu tiên câu mới / từng sai)</button></div>
      ${tipsHTML('reorder', true)}
      <div class="items">${RG.map(g => {
        const dn = g.ids.filter(id => S.it[id]).length, good = g.ids.filter(id => S.it[id] && S.it[id].last === 1).length;
        return `<div class="item"><h3>${esc(g.t)}</h3><p class="muted small">${g.ids.length} câu · đã làm ${dn} · đang đúng ${good}</p><div class="bar" style="color:var(--c1-ink)"><i style="width:${pct(good, g.ids.length)}%"></i></div><div class="row"><button data-act="grp" data-k="${g.k}">Luyện nhóm này</button></div></div>`;
      }).join('')}</div></div>`;
    el.onclick = e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      if (b.dataset.act === 'mix') { const ids = REO.map(x => [x.id, (S.it[x.id] ? (S.it[x.id].last === 1 ? 2 : 0) + S.it[x.id].n * .1 : 1) + Math.random()]).sort((a, b) => a[1] - b[1]).slice(0, 10).map(x => x[0]); startRo(ids, 'Trộn 10 câu'); rr(); }
      if (b.dataset.act === 'grp') { const g = RG.find(x => x.k === b.dataset.k); startRo(shuffle(g.ids), g.t); rr(); }
    };
    el.oninput = el.onchange = null;
    return;
  }
  if (u.i >= u.ids.length) {
    const ok = u.res.filter(r => r.ok).length, wrong = u.res.filter(r => !r.ok);
    el.innerHTML = `<div class="wrap stack"><h1>Kết quả: ${ok}/${u.res.length} câu đúng</h1>
      <p class="note"><b>Giáo viên:</b> ${ok === u.res.length ? 'Xuất sắc! Chuyển sang nhóm khác hoặc thử đề thi thử.' : ok / u.res.length >= .7 ? 'Khá tốt. Xem lại các câu sai: thường do vị trí trạng từ, mạo từ hoặc cấu trúc câu hỏi.' : 'Cần luyện thêm. Mẹo: tìm chủ ngữ + động từ chính trước, rồi mới ghép phần còn lại.'}${u.hints ? ` Bạn đã dùng ${u.hints} gợi ý.` : ''}</p>
      ${wrong.length ? `<div class="panel stack"><h2>Câu cần xem lại</h2><ol>${wrong.map(r => `<li><span class="muted">${esc(IDX[r.id].x.chunks.join(' / '))}</span><br><b>${esc(IDX[r.id].x.ans[0])}</b></li>`).join('')}</ol></div>` : ''}
      <div class="row">${wrong.length ? '<button class="primary" data-act="redo">Làm lại các câu sai</button>' : ''}<button data-act="back">Về danh sách nhóm</button></div></div>`;
    el.onclick = e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      if (b.dataset.act === 'redo') { startRo(shuffle(wrong.map(r => r.id)), 'Làm lại câu sai'); rr(); }
      if (b.dataset.act === 'back') { UI.reorder = null; rr(); }
    };
    return;
  }
  const it = IDX[u.ids[u.i]].x, full = u.a.pick.length === it.chunks.length, last = u.i + 1 >= u.ids.length;
  el.innerHTML = `<div class="wrap stack" style="max-width:900px">
    <div class="row between"><div><p class="muted small">${esc(u.title === RG.find(g => g.k === it.g).t ? u.title : u.title + ' · ' + RG.find(g => g.k === it.g).t)}</p><h1>Câu ${u.i + 1}/${u.ids.length}</h1></div><button class="ghost" data-act="quit">Thoát</button></div>
    <div class="bar prog"><i style="width:${pct(u.i, u.ids.length)}%"></i></div>
    ${htmlReo(it, u.a, u.show)}
    <div class="row">${u.show ? `<button class="primary" data-act="next">${last ? 'Xem kết quả' : 'Câu tiếp theo'}</button>` : `<button class="primary" data-act="check"${full ? '' : ' disabled'}>Kiểm tra</button><button data-act="hint">Gợi ý 1 mảnh</button><button class="ghost" data-act="clear">Xóa hết</button>${full ? '' : `<span class="muted small">Còn ${it.chunks.length - u.a.pick.length} mảnh chưa dùng</span>`}`}</div>
  </div>`;
  el.onclick = e => {
    if (compClick(e, () => u.a, rr)) return;
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act;
    if (a === 'quit') { UI.reorder = null; return rr(); }
    if (a === 'clear') { u.a.pick = []; return rr(); }
    if (a === 'hint' && it.sol) { let k = 0; while (k < u.a.pick.length && u.a.pick[k] === it.sol[k]) k++; u.a.pick = it.sol.slice(0, Math.min(k + 1, it.sol.length)); u.hints++; return rr(); }
    if (a === 'check') { const ok = reoOk(it, u.a); u.res.push({id: it.id, ok}); rec('reorder', it.id, ok ? 1 : 0, 1); u.show = true; return rr(); }
    if (a === 'next') { u.i++; u.show = false; if (u.i < u.ids.length) u.a = newReoAns(IDX[u.ids[u.i]].x); return rr(); }
  };
  el.oninput = el.onchange = null;
}

/* ---------- ĐIỀN TỪ / READING / MATCHING (luyện tập) ---------- */
const gradeMcq = (m, a) => m.qs.filter((q, i) => a[i] === q.ans).length;
function htmlMcq(m, a, show, start = 1) {
  return `<ol class="mq" start="${start}">${m.qs.map((q, i) => {
    const v = a[i], st = show ? (v === q.ans ? ' class="ok"' : ' class="bad"') : '';
    const right = q.opts[q.ans], vm = VMAP.get(right.toLowerCase().replace(/^(a|an) /, ''));
    return `<li${st}><p class="qtext paper">${esc(q.q)}</p><div class="opts">${q.opts.map((o, j) => `<button data-act="mc" data-id="${m.id}" data-i="${i}" data-v="${j}" aria-pressed="${v === j}"${show ? ' disabled' : ''} class="${show && j === q.ans ? 'right' : show && j === v ? 'wrong' : ''}">${LET[j]}. ${esc(o)}</button>`).join('')}</div>${show ? `<p class="why"><b>${v === q.ans ? 'Đúng' : v === undefined ? 'Chưa làm' : 'Sai'}</b> · Đáp án ${LET[q.ans]}. ${esc(right)}${vm ? ` – ${esc(fullVi(vm))}` : ''}</p>${viP(q.tr)}` : ''}</li>`;
  }).join('')}</ol>`;
}
const spellOk = (q, v) => !!v && q.ans.some(x => letters(x) === letters(v));
const gradeSpell = (m, a) => m.qs.filter((q, i) => spellOk(q, a[i])).length;
function htmlSpell(m, a, show) {
  return `<ol class="mq">${m.qs.map((q, i) => {
    const v = a[i] || '', ok = spellOk(q, v);
    const sent = esc(q.q).replace('___', `<span class="blank${show ? (ok ? ' ok' : ' bad') : ''}"><input id="sp-${m.id}-${i}" data-sp="${m.id}" data-i="${i}" value="${esc(v)}"${show ? ' disabled' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Từ cần điền câu ${i + 1}"></span>`);
    return `<li${show ? (ok ? ' class="ok"' : ' class="bad"') : ''}><div class="tiles" aria-label="Chữ cái bị xáo trộn">${q.mix.split(' ').map(w => `<span class="tw">${[...w].map(c => `<b>${c}</b>`).join('')}</span>`).join('')}</div><p class="qtext paper">${sent}</p>${show ? `<p class="why"><b>${ok ? 'Đúng' : v ? 'Sai' : 'Chưa làm'}</b> · Đáp án: <b>${esc(q.ans[0])}</b>${q.vi ? ` – ${esc(q.vi)}` : ''}</p>${viP(q.tr)}` : ''}</li>`;
  }).join('')}</ol>`;
}
const fixOk = (q, v) => !!v && v.w === q.wrong && q.fix.some(x => norm(x) === norm(v.t));
const gradeFix = (m, a) => m.qs.filter((q, i) => fixOk(q, a[i])).length;
function htmlFix(m, a, show) {
  return `<ol class="mq">${m.qs.map((q, i) => {
    const v = a[i] || {}, ok = fixOk(q, v);
    const toks = q.toks.map((t, j) => {
      const cls = show ? (j === q.wrong ? ' wrongw' : j === v.w ? ' pickedbad' : '') : j === v.w ? ' picked' : '';
      return `<button class="tok${cls}" data-act="fxw" data-id="${m.id}" data-i="${i}" data-w="${j}"${show ? ' disabled' : ''}>${esc(t)}</button>`;
    }).join(' ');
    const inp = v.w !== undefined || show ? `<label class="fxin">Sửa “${esc(q.toks[v.w] ?? '…')}” thành <input id="fx-${m.id}-${i}" data-fx="${m.id}" data-i="${i}" value="${esc(v.t || '')}"${show ? ' disabled' : ''} autocomplete="off" autocapitalize="off" spellcheck="false"></label>` : '<p class="muted small">Bấm vào từ/cụm từ bị sai.</p>';
    return `<li${show ? (ok ? ' class="ok"' : ' class="bad"') : ''}><p class="qtext paper toks">${toks}</p>${inp}${show ? `<p class="why"><b>${ok ? 'Đúng' : 'Sai'}</b> · Lỗi sai: <b>${esc(q.toks[q.wrong])}</b> → sửa thành <b>${esc(q.fix.join(' / '))}</b>${!ok && v.w === q.wrong ? ' (bạn tìm đúng chỗ sai nhưng sửa chưa đúng)' : ''}</p>${viP(q.tr)}` : ''}</li>`;
  }).join('')}</ol>`;
}
const PR = {
  spell: {h1: 'Xếp chữ cái thành từ', list: SPELLSETS, html: htmlSpell, grade: (x, a) => [gradeSpell(x, a), x.qs.length], instr: 'Unscramble the letters to complete each sentence.', meta: x => `${x.qs.length} câu · ${x.src}`, help: 'Đọc câu để đoán từ, rồi gõ từ đúng vào chỗ trống. Không cần phân biệt hoa thường; từ có nhiều chữ thì cách nhau bằng dấu cách.'},
  fix: {h1: 'Tìm và sửa lỗi sai', list: FIXSETS, html: htmlFix, grade: (x, a) => [gradeFix(x, a), x.qs.length], instr: 'Each sentence has ONE mistake. Find it and correct it.', meta: x => `${x.qs.length} câu · ${x.src}`, help: 'Bấm vào từ (hoặc cụm từ) sai, rồi gõ cách sửa đúng. Chỉ đúng khi chọn đúng chỗ sai VÀ sửa đúng.'},
  mcq: {h1: 'Trắc nghiệm từ vựng (A–D)', list: MCQSETS, html: htmlMcq, grade: (x, a) => [gradeMcq(x, a), x.qs.length], instr: 'Choose the best word from A, B, C and D.', meta: x => `${x.qs.length} câu · ${x.src}`, help: 'Bấm chọn một phương án cho mỗi câu, làm xong cả bộ rồi bấm Nộp để xem đáp án và nghĩa của từ.'},
  gap: {h1: 'Điền từ vào đoạn văn', list: GAPS, html: htmlGap, grade: (x, a) => [gradeGap(x, a), x.blanks.length], instr: 'Read the text and fill in the blanks with the correct words from the box. There are three extra words.', meta: x => `${x.blanks.length} chỗ trống · ${x.src}`, help: 'Bấm một từ trong hộp để điền vào chỗ trống đang chọn, hoặc gõ trực tiếp. Bấm lại từ đã dùng để gỡ ra.'},
  reading: {h1: 'Reading True / False', list: READS, html: htmlRead, grade: (x, a) => [gradeRead(x, a), x.qs.length], instr: 'Read the passage and decide if the statements are True (T) or False (F).', meta: x => `${x.qs.length} câu · GV soạn`, help: ''},
  match: {h1: 'Matching responses', list: MATCH, html: htmlMatch, grade: (x, a) => [gradeMatch(x, a), x.pairs.length], instr: 'Match each question, request, offer or suggestion (1–7) with the most appropriate response (A–G). Use each response ONCE only.', meta: x => `${x.pairs.length} cặp · ${x.fixed ? 'Đề ôn của lớp' : 'GV soạn'}`, help: ''},
};
const TIPKEY = {mcq: 'mcq', spell: 'spell', fix: 'fix', gap: 'gap', reading: 'reading', match: 'match'};
function vPractice(el, type) {
  const c = PR[type], u = UI[type];
  if (!u) {
    el.innerHTML = `<div class="wrap stack"><div><h1>${c.h1}</h1><p class="instr">${esc(c.instr)}</p></div>
      ${tipsHTML(TIPKEY[type], true)}
      <div class="items">${c.list.map(x => { const p = S.it[x.id]; return `<div class="item"><h3>${esc(x.title)}</h3><p class="muted small">${esc(c.meta(x))}</p>${p ? `<span class="tag ${p.last === 1 ? 'ok' : p.last < .6 ? 'bad' : ''}">Lần gần nhất ${Math.round(p.last * 100)}% · tốt nhất ${Math.round(p.best * 100)}%</span>` : '<span class="tag">Chưa làm</span>'}<div class="row"><button data-act="open" data-id="${x.id}"${p ? '' : ' class="primary"'}>${p ? 'Làm lại' : 'Làm bài'}</button></div></div>`; }).join('')}</div></div>`;
    el.onclick = e => { const b = e.target.closest('[data-act="open"]'); if (b) { UI[type] = {id: b.dataset.id, a: {}, show: false}; rr(); scrollTo(0, 0); } };
    el.oninput = el.onchange = null;
    return;
  }
  const x = IDX[u.id].x, i = c.list.indexOf(x), [ok, tot] = c.grade(x, u.a);
  let extra = '';
  if (u.show && type === 'gap') {
    const ws = x.blanks.map(w => VMAP.get(w.toLowerCase())).filter(Boolean);
    if (ws.length) extra = `<div class="panel"><h3>Từ trong bài cần nhớ</h3><ul>${ws.map(v => `<li><b>${esc(v.term)}</b>: ${esc(v.vi)}</li>`).join('')}</ul></div>`;
  }
  const answered = type === 'gap' ? Object.keys(u.a).length : Object.keys(u.a).length;
  el.innerHTML = `<div class="wrap stack">
    <div class="row between"><button class="ghost" data-act="list">‹ Tất cả bài</button><span class="muted small">Bài ${i + 1}/${c.list.length}</span></div>
    <div><h1>${esc(x.title)}</h1><p class="instr">${esc(c.instr)}</p>${c.help ? `<p class="muted small">${esc(c.help)}</p>` : ''}</div>
    ${c.html(x, u.a, u.show)}
    ${u.show ? `<p class="note"><b>Kết quả: ${ok}/${tot}.</b> ${ok === tot ? 'Hoàn hảo!' : 'Đọc phần giải thích ở từng câu sai, rồi bấm Làm lại để luyện cho chắc. Bài này đã được thêm vào Sổ lỗi.'}</p>${extra}` : ''}
    <div class="row">${u.show ? `<button data-act="again">Làm lại bài này</button>${i + 1 < c.list.length ? '<button class="primary" data-act="nextx">Bài tiếp theo</button>' : ''}` : `<button class="primary" data-act="check">Nộp và chấm điểm</button><span class="muted small">Đã làm ${answered}/${tot}</span>`}</div>
  </div>`;
  el.onclick = e => {
    if (compClick(e, () => u.a, rr)) return;
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act;
    if (a === 'list') { UI[type] = null; return rr(); }
    if (a === 'check') { rec(type, x.id, ok, tot); u.show = true; rr(); return; }
    if (a === 'again') { UI[type] = {id: x.id, a: {}, show: false}; rr(); return scrollTo(0, 0); }
    if (a === 'nextx') { UI[type] = {id: c.list[i + 1].id, a: {}, show: false}; rr(); return scrollTo(0, 0); }
  };
  el.oninput = e => compInput(e, () => u.a);
  el.onchange = e => compChange(e, () => u.a, rr);
}

/* ---------- THI THỬ ---------- */
const EXAM_MIN = 80;
function newExam() {
  const pick = (arr, n) => arr.map(x => [x.id, (S.it[x.id]?.n || 0) + Math.random() * 1.5]).sort((a, b) => a[1] - b[1]).slice(0, n).map(x => x[0]);
  const reo = pick(REO, 8);
  const mcq = shuffle(MCQSETS.flatMap(s => s.qs.map((q, i) => [s.id, i]))).slice(0, 10);
  const from = sets => shuffle(sets.flatMap(s => s.qs.map((q, i) => [s.id, i])));
  const spell = from(SPELLSETS).slice(0, 5), fix = from(FIXSETS).slice(0, 5);
  S.cur = {start: Date.now(), dur: EXAM_MIN * 60, mcq, spell, fix, gap: pick(GAPS, 2), read: pick(READS, 2), match: pick(MATCH, 1)[0], reo, ans: {}, done: false};
  reo.forEach(id => S.cur.ans[id] = newReoAns(IDX[id].x));
  UI.confirm = false; save();
}
function examParts(c) {
  const A = id => c.ans[id] || (c.ans[id] = {});
  let n = 1;
  const parts = [];
  if (c.mcq) {
    const x = {id: 'xmcq', virtual: true, qs: c.mcq.map(([sid, i]) => IDX[sid].x.qs[i])};
    parts.push({k: 'mcq', name: 'Multiple choice', instr: PR.mcq.instr, items: [{x, s: 1}], html: (o, sh) => htmlMcq(o.x, A(o.x.id), sh, 1), grade: o => [gradeMcq(o.x, A(o.x.id)), o.x.qs.length]});
  }
  if (c.spell) {
    const x = {id: 'xspell', virtual: true, qs: c.spell.map(([sid, i]) => IDX[sid].x.qs[i])};
    parts.push({k: 'spell', name: 'Unscramble the letters', instr: PR.spell.instr, items: [{x, s: 1}], html: (o, sh) => htmlSpell(o.x, A(o.x.id), sh), grade: o => [gradeSpell(o.x, A(o.x.id)), o.x.qs.length]});
  }
  if (c.fix) {
    const x = {id: 'xfix', virtual: true, qs: c.fix.map(([sid, i]) => IDX[sid].x.qs[i])};
    parts.push({k: 'fix', name: 'Find and correct the mistake', instr: PR.fix.instr, items: [{x, s: 1}], html: (o, sh) => htmlFix(o.x, A(o.x.id), sh), grade: o => [gradeFix(o.x, A(o.x.id)), o.x.qs.length]});
  }
  const gp = c.gap.map(id => { const x = IDX[id].x, s = n; n += x.blanks.length; return {x, s}; });
  parts.push({k: 'gap', name: 'Fill in the blanks', instr: PR.gap.instr, items: gp, html: (o, sh) => htmlGap(o.x, A(o.x.id), sh, o.s), grade: o => [gradeGap(o.x, A(o.x.id)), o.x.blanks.length]});
  n = 1;
  const rd = c.read.map(id => { const x = IDX[id].x, s = n; n += x.qs.length; return {x, s}; });
  parts.push({k: 'reading', name: 'Reading True / False', instr: PR.reading.instr, items: rd, html: (o, sh) => htmlRead(o.x, A(o.x.id), sh, o.s), grade: o => [gradeRead(o.x, A(o.x.id)), o.x.qs.length]});
  parts.push({k: 'match', name: 'Matching responses', instr: PR.match.instr, items: [{x: IDX[c.match].x, s: 1}], html: (o, sh) => htmlMatch(o.x, A(o.x.id), sh, 1), grade: o => [gradeMatch(o.x, A(o.x.id)), o.x.pairs.length]});
  parts.push({k: 'reorder', name: 'Reorder the words', instr: 'Reorder the given words to make meaningful sentences or questions.', items: c.reo.map((id, i) => ({x: IDX[id].x, s: i + 1})), html: (o, sh) => htmlReo(o.x, A(o.x.id), sh, o.s), grade: o => [reoOk(o.x, A(o.x.id)) ? 1 : 0, 1]});
  parts.forEach((p, i) => p.name = `Part ${i + 1} · ${p.name}`);
  return parts;
}
function examProgress(c) {
  let done = 0, tot = 0;
  if (c.mcq) { tot += c.mcq.length; done += Object.keys(c.ans.xmcq || {}).length; }
  if (c.spell) { tot += c.spell.length; done += Object.keys(c.ans.xspell || {}).length; }
  if (c.fix) { tot += c.fix.length; done += Object.values(c.ans.xfix || {}).filter(v => v.w !== undefined && (v.t || '').trim()).length; }
  c.gap.forEach(id => { tot += IDX[id].x.blanks.length; done += Object.keys(c.ans[id] || {}).length; });
  c.read.forEach(id => { tot += IDX[id].x.qs.length; done += Object.keys(c.ans[id] || {}).length; });
  tot += IDX[c.match].x.pairs.length; done += Object.keys(c.ans[c.match] || {}).length;
  c.reo.forEach(id => { tot++; if (c.ans[id].pick.length === IDX[id].x.chunks.length) done++; });
  return [done, tot];
}
function submitExam() {
  const c = S.cur; if (!c || c.done) return;
  const parts = examParts(c).map(p => {
    let ok = 0, tot = 0;
    p.items.forEach(o => { const [a, b] = p.grade(o); ok += a; tot += b; rec(p.k, o.x.virtual ? null : o.x.id, a, b); });
    return {k: p.k, name: p.name, ok, tot};
  });
  const ok = parts.reduce((s, p) => s + p.ok, 0), tot = parts.reduce((s, p) => s + p.tot, 0);
  c.done = true; c.end = Date.now(); c.parts = parts;
  S.exams.push({d: Date.now(), ok, tot, mins: Math.round((c.end - c.start) / 60000), parts: parts.map(p => [p.k, p.ok, p.tot])});
  UI.confirm = false; save();
}
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
function vExam(el) {
  const c = S.cur;
  const hist = S.exams.length ? `<div class="panel stack"><h2>Lịch sử thi thử</h2><div class="stack">${S.exams.slice(-8).reverse().map(x => { const dt = new Date(x.d); return `<div class="prow"><span class="small">${dt.getDate()}/${dt.getMonth() + 1} · ${x.mins} phút</span><span class="bar"><i style="width:${pct(x.ok, x.tot)}%"></i></span><b>${(x.ok / x.tot * 10).toFixed(1)}</b></div>`; }).join('')}</div></div>` : '';
  const startBtn = `<button class="primary" data-act="start">Bắt đầu đề mới (${EXAM_MIN} phút)</button>`;
  if (!c) {
    el.innerHTML = `<div class="wrap stack" style="max-width:900px"><h1>Thi thử</h1>
      <p class="note"><b>Giáo viên:</b> Làm như thi thật: tắt điện thoại, không mở mẹo, không tra từ. Hết giờ trang tự nộp bài. Đề được bốc ngẫu nhiên, ưu tiên các câu bạn chưa gặp, nên mỗi lần thi là một đề khác nhau.</p>
      <div class="panel stack"><h2>Cấu trúc đề</h2>
        <div class="prow"><span>Part 1 · Multiple choice</span><span class="muted small">Chọn từ đúng A–D, bốc từ các topic</span><b>10 câu</b></div>
        <div class="prow"><span>Part 2 · Unscramble</span><span class="muted small">Xếp chữ cái thành từ để hoàn thành câu</span><b>5 câu</b></div>
        <div class="prow"><span>Part 3 · Error correction</span><span class="muted small">Tìm và sửa một lỗi sai trong mỗi câu</span><b>5 câu</b></div>
        <div class="prow"><span>Part 4 · Fill in the blanks</span><span class="muted small">2 đoạn văn, mỗi hộp từ có 3 từ thừa</span><b>~11 câu</b></div>
        <div class="prow"><span>Part 5 · Reading T/F</span><span class="muted small">2 bài đọc × 5 câu</span><b>10 câu</b></div>
        <div class="prow"><span>Part 6 · Matching</span><span class="muted small">7 câu hỏi – 7 câu trả lời</span><b>7 câu</b></div>
        <div class="prow"><span>Part 7 · Reorder</span><span class="muted small">Sắp xếp thành câu hoặc câu hỏi</span><b>8 câu</b></div>
        <p class="muted small">Mỗi câu 1 điểm, quy về thang 10.</p>
      </div>
      <div class="row">${startBtn}</div>${hist}</div>`;
    el.onclick = e => { if (e.target.closest('[data-act="start"]')) { newExam(); rr(); } };
    el.oninput = el.onchange = null;
    return;
  }
  const parts = examParts(c);
  const A = id => c.ans[id];
  if (c.done) {
    const ok = c.parts.reduce((s, p) => s + p.ok, 0), tot = c.parts.reduce((s, p) => s + p.tot, 0), sc = ok / tot * 10;
    const weak = c.parts.slice().sort((a, b) => a.ok / a.tot - b.ok / b.tot)[0];
    el.innerHTML = `<div class="wrap stack">
      <section class="hero"><div><p class="small">Điểm đề thi thử</p><div class="score">${sc.toFixed(1)}<span style="font-size:.4em">/10</span></div><p>${ok}/${tot} câu đúng · ${Math.round((c.end - c.start) / 60000)} phút</p></div>
        <div class="plan stack"><h2>Theo từng phần</h2>${c.parts.map(p => `<div class="prow"><span class="small">${esc(p.name.replace(/^Part \d · /, ''))}</span><span class="bar"><i style="width:${pct(p.ok, p.tot)}%"></i></span><b>${p.ok}/${p.tot}</b></div>`).join('')}</div></section>
      <p class="note"><b>Giáo viên:</b> ${sc >= 8.5 ? 'Rất tốt! Bạn đã sẵn sàng. Duy trì ôn thẻ từ vựng và làm thêm 1–2 đề để giữ phong độ.' : sc >= 6.5 ? `Khá ổn. Phần yếu nhất là ${esc(weak.name.replace(/^Part \d · /, ''))} (${weak.ok}/${weak.tot}). Xem lại lời giải bên dưới, rồi luyện thêm dạng này trước đề tiếp theo.` : `Cần cố gắng thêm. Ưu tiên ${esc(weak.name.replace(/^Part \d · /, ''))} (${weak.ok}/${weak.tot}) và ôn lại từ vựng của các topic có từ bạn sai. Các bài sai đã vào Sổ lỗi.`}</p>
      <div class="row">${startBtn}<a class="btn" href="#mistakes">Mở Sổ lỗi</a></div>
      ${parts.map(p => `<section class="part"><h2>${p.name}</h2><p class="instr">${esc(p.instr)}</p>${p.items.map(o => p.html(o, true)).join('')}</section>`).join('')}
      ${hist}</div>`;
    el.onclick = e => { if (e.target.closest('[data-act="start"]')) { newExam(); rr(); } };
    el.oninput = el.onchange = null;
    return;
  }
  const left = () => c.dur - (Date.now() - c.start) / 1000;
  if (left() <= 0) { submitExam(); return rr(); }
  const [dn, tt] = examProgress(c);
  el.innerHTML = `<div class="sticky"><div class="wrap row between">
      <div class="row"><span class="timer${left() < 300 ? ' low' : ''}" id="timer">${fmt(left())}</span><span class="muted small" id="exam-prog">Đã làm ${dn}/${tt}</span></div>
      <div class="row">${parts.map((p, i) => `<a class="small" href="#exam" data-act="jump" data-i="${i}">P${i + 1}</a>`).join(' ')}<button class="primary" data-act="ask">Nộp bài</button></div>
    </div>${UI.confirm ? `<div class="wrap"><div class="dialog row between" style="margin-top:10px"><span>${dn < tt ? `Còn <b>${tt - dn}</b> câu chưa làm. ` : ''}Nộp bài và chấm điểm?</span><span class="row"><button class="primary" data-act="submit">Nộp bài</button><button data-act="cancel">Làm tiếp</button></span></div></div>` : ''}</div>
    <div class="wrap stack" style="padding-top:16px">
    ${parts.map((p, i) => `<section class="part" id="part-${i}"><h2>${p.name}</h2><p class="instr">${esc(p.instr)}</p>${p.items.map(o => p.html(o, false)).join('')}</section>`).join('')}
    <div class="row"><button class="primary" data-act="ask">Nộp bài</button><button class="ghost" data-act="abandon">Bỏ đề này</button></div></div>`;
  timer = setInterval(() => {
    const t = $('#timer'); if (!t) return clearInterval(timer);
    const l = left(); t.textContent = fmt(Math.max(0, l)); t.classList.toggle('low', l < 300);
    if (l <= 0) { clearInterval(timer); submitExam(); rr(); scrollTo(0, 0); }
  }, 1000);
  const upd = () => { save(); const [d2, t2] = examProgress(c); const p = $('#exam-prog'); if (p) p.textContent = `Đã làm ${d2}/${t2}`; };
  el.onclick = e => {
    if (compClick(e, A, () => { save(); rr(); })) return;
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act;
    if (a === 'jump') { e.preventDefault(); document.getElementById('part-' + b.dataset.i)?.scrollIntoView(); }
    if (a === 'ask') { UI.confirm = true; rr(); scrollTo(0, 0); }
    if (a === 'cancel') { UI.confirm = false; rr(); }
    if (a === 'submit') { submitExam(); rr(); scrollTo(0, 0); }
    if (a === 'abandon') { S.cur = null; save(); rr(); }
  };
  el.oninput = e => compInput(e, A, upd);
  el.onchange = e => compChange(e, A, () => { save(); rr(); });
}

/* ---------- SỔ LỖI ---------- */
function vMist(el) {
  const list = Object.entries(S.mist).filter(([id]) => IDX[id]).sort((a, b) => b[1].ts - a[1].ts);
  const weakW = VOC.filter(v => S.v[v.term] && S.v[v.term].b <= 1 && S.v[v.term].ng).sort((a, b) => S.v[b.term].ng - S.v[a.term].ng);
  const label = (id) => { const {type, x} = IDX[id]; return type === 'reorder' ? x.chunks.join(' / ') : x.title; };
  el.innerHTML = `<div class="wrap stack"><h1>Sổ lỗi</h1>
    <p class="note"><b>Giáo viên:</b> Bài nào chưa đạt điểm tối đa sẽ nằm ở đây. Làm lại đúng hết thì bài tự rời sổ. Hãy làm lại sau 1–2 ngày, đừng làm ngay khi còn nhớ đáp án.</p>
    ${list.length ? `<div class="items">${list.map(([id, m]) => `<div class="item"><span class="tag t${TYPES[m.type].c}" style="align-self:flex-start">${TYPES[m.type].name}</span><p>${esc(label(id))}</p><p class="muted small">Lần gần nhất: ${esc(m.s)} · ${new Date(m.ts).toLocaleDateString('vi-VN')}</p><div class="row"><button data-act="redo" data-id="${id}">Làm lại</button></div></div>`).join('')}</div>`
      : `<div class="panel empty"><h2>Sổ lỗi đang trống</h2><p class="muted">Chưa có bài sai nào, hoặc bạn đã sửa hết. Làm thêm bài luyện tập hay đề thi thử nhé.</p></div>`}
    <div class="panel stack"><div class="row between"><h2>Từ vựng hay quên (${weakW.length})</h2>${weakW.length ? '<button class="primary" data-act="weak">Ôn các từ này bằng thẻ</button>' : ''}</div>
    ${weakW.length ? `<div class="scroll"><table class="stack-t"><thead><tr><th>Từ</th><th>Nghĩa</th><th>Số lần quên</th></tr></thead><tbody>${weakW.slice(0, 40).map(v => `<tr><td data-l="Từ"><b>${esc(v.term)}</b></td><td data-l="Nghĩa">${esc(v.vi)}</td><td data-l="Số lần quên">${S.v[v.term].ng}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Từ bạn chọn "Chưa nhớ" hoặc trả lời sai trong trắc nghiệm sẽ hiện ở đây.</p>'}</div></div>`;
  el.onclick = e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'weak') { UI.vocab.tab = 'cards'; fcBuild('weak'); return go('vocab'); }
    if (b.dataset.act === 'redo') {
      const id = b.dataset.id, {type} = IDX[id];
      if (type === 'reorder') startRo([id], 'Sổ lỗi'); else UI[type] = {id, a: {}, show: false};
      go(TYPES[type].hash);
    }
  };
  el.oninput = el.onchange = null;
}

const V = {home: vHome, vocab: vVocab, mcq: el => vPractice(el, 'mcq'), spell: el => vPractice(el, 'spell'), fix: el => vPractice(el, 'fix'), reorder: vReorder, gapfill: el => vPractice(el, 'gap'), reading: el => vPractice(el, 'reading'), matching: el => vPractice(el, 'match'), exam: vExam, mistakes: vMist};
addEventListener('resize', () => document.documentElement.style.setProperty('--hdr', $('header.top').offsetHeight + 'px'));
render();
}
