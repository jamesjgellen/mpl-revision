{
const L = Logic, KEY = 'mpl-revision', app = document.getElementById('app');
const LESSONS = TOPICS.flatMap(t => t.lessons.map(l => ({ ...l, k: t.k })));
const qs = l => (l.steps || []).filter(s => s.id), ALL = {};
LESSONS.forEach(l => qs(l).forEach(q => ALL[q.id] = q));
const fresh = () => ({ v: 1, pts: 0, days: {}, items: {}, done: {}, tests: {}, live: {}, essays: [], draft: null });
const valid = d => d && d.v === 1 && Number.isFinite(d.pts) && ['days', 'items', 'done', 'tests'].every(k => d[k] && typeof d[k] === 'object' && !Array.isArray(d[k]));
let S = fresh(), saves = true;
try { const d = JSON.parse(localStorage.getItem(KEY)); if (valid(d)) S = { ...fresh(), ...d } } catch { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); saves = true } catch { saves = false } };
const now = () => L.today();
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e };
const btn = (cls, html, fn) => { const b = el('button', cls, html); b.type = 'button'; b.onclick = fn; return b };
const nice = d => new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const power = l => L.strength(qs(l).map(q => q.id), S.items, S.done[l.id], now());
const usable = q => q.t != 'own' || !!(S.live[q.n] || '').trim();
const CORE = LESSONS.filter(l => l.k != 5);
const learnt = () => LESSONS.filter(l => S.done[l.id]);
const due = () => learnt().flatMap(qs).filter(q => usable(q) && S.items[q.id] && S.items[q.id].due <= now()).sort((a, b) => S.items[a.id].box - S.items[b.id].box);
const passed = k => S.tests[k] && S.tests[k].best >= 80;
const units = () => TOPICS.filter(t => !t.opt).flatMap(t => [...t.lessons.filter(l => !S.done[l.id]).map(l => ({ id: l.id, text: l.id + ' ' + l.title, ready: !!l.steps })), ...passed(t.k) ? [] : [{ test: t.k, text: 'Test: ' + t.name, ready: t.lessons.every(l => l.steps) }]]);
const writing = makeWriting({ el, btn, app, S: () => S, save, now, page, nice, L });
const doneToday = () => Object.values(S.done).includes(now()) || Object.values(S.tests).some(t => t.date === now() && t.best >= 80);
const PACE = { on: 'On pace', full: 'On pace, with some two-lesson days', tight: 'Tight. Do topics 1 and 3 first', late: 'Learning time is over. Fit in what you can', done: 'Everything covered' };

/* The building: one storey per topic, one bay per lesson */
function building(fresh) {
  const W = [[20, 280], [44, 256], [20, 216], [88, 176], [70, 180]], deep = LESSONS.some(l => l.k == 5 && S.done[l.id]);
  let o = `<defs><pattern id="h" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V9" stroke="#000" stroke-width="3"/></pattern></defs><path d="M0 312H320V${deep ? 398 : 332}H0z" fill="url(#h)"/><path d="M0 312H320" stroke="#000" stroke-width="7"/>`;
  TOPICS.forEach((t, i) => {
    const [x, w] = W[i], b = t.opt ? 389 : 309 - i * 72, y = b - 72, n = t.lessons.length, p = t.lessons.map(power), started = p.some(Boolean), bw = w / n;
    if (t.opt) { if (!started) return; o += `<rect x="${x}" y="${y}" width="${w}" height="72" fill="#fff"/>` }
    if (!started) { o += `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="68" fill="#fff" stroke="#000" stroke-width="2.5" stroke-dasharray="3 7"/><text x="${x + 14}" y="${y + 43}" font-size="19" font-weight="800" fill="#555" style="font-stretch:75%">${t.name}</text>`; return }
    o += `<rect x="${x}" y="${y}" width="${w}" height="24"/><text x="${x + 8}" y="${y + 18}" font-size="16" font-weight="900" fill="#fff" style="font-stretch:80%">${t.name}</text>` + (passed(t.k) ? `<text x="${x + w - 8}" y="${y + 18}" text-anchor="end" font-size="13" font-weight="800" fill="#d4ff00">Signed off</text>` : '');
    p.forEach((v, j) => {
      const a = x + j * bw, c = y + 24; let g;
      if (v == 2) g = `<rect x="${a + 2.5}" y="${c}" width="${bw - 5}" height="45.5" fill="#d4ff00" stroke="#000" stroke-width="5"/>` + (j % 3 == 1 ? `<rect x="${a + bw / 2 - 7}" y="${c + 18}" width="14" height="28"/>` : `<path d="M${a + bw / 2 - 9} ${c + 13}h18v16h-18zM${a + bw / 2} ${c + 13}v16" fill="#fff" stroke="#000" stroke-width="3"/>`);
      else if (v == 1) g = `<g stroke="#000" stroke-width="4" fill="none"><path d="M${a + 4} ${c}V${b}M${a + bw - 4} ${c}V${b}M${a} ${c + 14}h${bw}M${a} ${c + 32}h${bw}M${a + 4} ${b - 2}L${a + bw - 4} ${c}"/></g>`;
      else g = `<rect x="${a + 3}" y="${c + 2}" width="${bw - 6}" height="43" fill="none" stroke="#000" stroke-width="2" stroke-dasharray="2 5"/>`;
      o += `<g class="${fresh === t.lessons[j].id ? 'new' : ''}">${g}</g>`;
    });
  });
  return `<svg viewBox="-4 16 328 ${deep ? 382 : 316}" role="img" aria-label="Your building. ${TOPICS.map(t => t.name + ': ' + t.lessons.filter(l => power(l) == 2).length + ' of ' + t.lessons.length + ' solid').join('. ')}">${o}</svg>`;
}

/* Tabs */
const TABS = { Home: home, Lessons: lessons, Write: m => writing.list(m), Plan: planPage, Progress: progress };
let tab = 'Home';
function page(name) {
  tab = name; app.replaceChildren(); const m = el('main'); app.append(m); TABS[name](m);
  const n = el('nav'); for (const k in TABS) { const b = btn('', k, () => page(k)); if (k == name) b.setAttribute('aria-current', 'page'); n.append(b) } app.append(n);
}
function levelBar() { const v = L.level(S.pts); return `<div class="xp" role="img" aria-label="${S.pts - v.from} of ${v.to - v.from} points to the next level"><i style="width:${(S.pts - v.from) / (v.to - v.from) * 100}%"></i></div>` }
function home(m) {
  const v = L.level(S.pts), st = L.streak(S.days, now()), d = due(), u = units().find(x => x.ready), left = L.diff(now(), '2027-01-25');
  m.append(el('div', 'row', `<h1>Level ${v.n}</h1><span>${st.n} day streak</span>`), el('div', '', levelBar()), el('div', 'draw', building()));
  m.append(el('p', '', left > 0 ? `<b>${left} day${left == 1 ? '' : 's'} to go.</b> ${PACE[L.plan(units(), now(), doneToday()).pace]}.` : left == 0 ? '<b>Exam day.</b> It opens at 10:00 on Blackboard and you have 24 hours.' : left == -1 ? '<b>Last stretch.</b> Your 24 hours end this morning. Check your exact deadline on Blackboard.' : 'The exam is over. Well done.'));
  if (left <= 1 && left >= -1) m.append(btn('go', '<span>Exam-day plan</span>', examDay), btn('go w', '<span>Fact sheet</span>', facts));
  const start = u && (() => u.test ? test(u.test) : lesson(u.id)), rev = d.length >= 1;
  const R = c => btn('go' + c, `<span>Review ${d.length > 12 ? '12 of ' : ''}${d.length} due</span><span>${Math.max(1, Math.round(Math.min(d.length, 12) / 3))} min</span>`, review);
  if (rev && (d.length >= 6 || doneToday() || !u)) { m.append(R('')); if (u) m.append(btn('go w', `<span>${u.text}</span>`, start)) }
  else if (u) { m.append(btn('go', `<span>${u.text}</span><span>${u.test ? '5' : '4'} min</span>`, start)); if (rev) m.append(R(' w')) }
  else if (learnt().length) m.append(btn('go', '<span>Mixed test</span><span>4 min</span>', () => test(0)));
  const w = writing.tasks().find(x => x.d == now()); if (w) m.append(btn('go w', `<span>${w.text}</span>`, () => writing.open(w.ks)));
  if (!saves) m.append(el('p', 'sm', 'This browser is blocking storage, so progress will be lost when you close the page.'));
}
function lessons(m) {
  m.append(el('h1', '', 'Lessons'), btn('go w', '<span>Fact sheet</span><span>with sources</span>', facts));
  const n = learnt().length;
  if (n) m.append(btn('go', `<span>Mixed test</span><span>everything so far</span>`, () => test(0)));
  const sk = learnt().flatMap(qs).filter(q => q.t == 'sketch'); if (sk.length) m.append(btn('go w', `<span>Sketch drill</span><span>${sk.length}</span>`, () => run('Sketch drill', shuffle(sk), 'review')));
  TOPICS.forEach(t => {
    m.append(el('h2', '', t.name)); if (t.opt) m.append(el('p', 'sm', 'Optional. Not in the exam topics, but good for making links.')); const g = el('div', 'list');
    t.lessons.forEach(l => { const p = power(l), b = btn('s' + p, `<b>${l.id}</b><span>${l.title}</span><span class="st">${['New', 'Shaky', 'Solid'][p]}</span>`, () => lesson(l.id)); g.append(b) });
    { const r = S.tests[t.k], own = t.k == 4 && t.lessons.some(l => !S.done[l.id]), b = btn(passed(t.k) ? 's2' : '', `<b>Test</b><span>${own ? 'Opens when your notes are in' : '80% to pass'}</span><span class="st">${r ? 'Best ' + r.best + '%' : ''}</span>`, () => test(t.k)); b.disabled = own; g.append(b) }
    m.append(g);
  });
}
const reader = title => {
  app.replaceChildren(); const p = el('div', 'prog'), x = btn('', '&times;', () => page(tab)), m = el('main', 'slide'); x.setAttribute('aria-label', 'Close ' + title); p.append(x); app.append(p, m); m.append(el('h1', '', title)); return m;
};
// Suggested timings, starting when the exam opens
const EXAM = [['10:00', 'Read all four questions twice. Pick the two you have most to say about.'], ['10:30', 'Plan both answers: lecture points, evidence, links, diagram.'], ['11:30', 'Break, then write the first draft of answer one.'], ['14:00', 'Eat. Write the first draft of answer two.'], ['16:30', 'Draw one clear, labelled diagram for each answer.'], ['17:30', 'Check each fact against its source, and add references.'], ['19:00', 'Stop. Eat, rest and sleep properly.'], ['Tue 08:00', 'Read both aloud. Fix, trim to the word limit, check the diagrams.'], ['Tue 09:00', 'Submit, with time to spare. Open the uploaded file to check it.']];
function examDay() {
  const m = reader('Exam day'), g = el('div'); m.append(el('p', '', 'You have 24 hours, so there is no rush. These times are a suggestion. Your real deadline is the one on Blackboard.'));
  EXAM.forEach(([t, d]) => g.append(el('div', 'day', `<b>${t}</b><span>${d}</span>`))); m.append(g, el('p', 'sm', 'Check the rules on the exam page for what you may use and how to reference it. Put everything in your own words.'));
}
function facts() {
  const m = reader('Fact sheet'); m.append(el('p', '', 'Every key point in the app, with where it came from. Go to the source itself before you reference it.'));
  const i = el('input'); i.type = 'text'; i.placeholder = 'Search'; i.setAttribute('aria-label', 'Search the fact sheet'); const g = el('div'), none = el('p', 'sm', 'Nothing matches that.'); none.hidden = true; m.append(i, g, none);
  TOPICS.filter(t => t.k != 4).forEach(t => { const s = el('section'); s.append(el('h2', '', t.name)); t.lessons.forEach(l => l.steps.filter(c => c.h).forEach(c => s.append(el('div', 'fact', `<b>${c.h}</b><p>${c.p}</p>${c.s ? `<p class="sm">From: ${c.s}. Lesson ${l.id}</p>` : ''}`)))); g.append(s) });
  const own = TOPICS.find(t => t.k == 4).lessons.flatMap(l => l.steps).filter(c => c.note && (S.live[c.note] || '').trim());
  if (own.length) { const s = el('section'); s.append(el('h2', '', 'Your live project')); own.forEach(c => { const d = el('div', 'fact', `<b>${c.q}</b>`), p = el('p', 'pre'); p.textContent = S.live[c.note]; d.append(p); s.append(d) }); g.append(s) }
  i.oninput = () => { const v = i.value.trim().toLowerCase(); let any = false; g.querySelectorAll('section').forEach(s => { let n = 0; s.querySelectorAll('.fact').forEach(f => { f.hidden = !f.textContent.toLowerCase().includes(v); n += !f.hidden }); s.hidden = !n; any = any || n > 0 }); none.hidden = any };
}
const FINAL = [['2027-01-18', 'Mixed test, then clear the scaffolding'], ['2027-01-20', 'Practise your shaky questions'], ['2027-01-22', 'Sketch drill'], ['2027-01-24', 'Light mixed test, then stop'], ['2027-01-25', '<b>Exam opens, 10:00 on Blackboard.</b> Answer 2 of 4. You have 24 hours']];
function planPage(m) {
  const p = L.plan(units(), now(), doneToday()), rows = {};
  for (const d in p.rows) rows[d] = p.rows[d].map(u => u.text);
  FINAL.forEach(([d, t]) => { if (d >= now()) (rows[d] = rows[d] || []).push(t) });
  writing.tasks().forEach(w => (rows[w.d] = rows[w.d] || []).push(w.text));
  if (!rows[now()] && now() <= L.END) rows[now()] = [doneToday() ? 'Done for today. Reviews if you fancy it' : 'Reviews'];
  m.append(el('h1', '', 'Plan'), el('p', '', `<b>${PACE[p.pace]}.</b> The plan moves by itself if you miss a day or get ahead.`), btn('go w', '<span>Exam-day plan</span>', examDay));
  const g = el('div'); Object.keys(rows).sort().forEach(d => g.append(el('div', 'day' + (d == now() ? ' now' : ''), `<b>${d == now() ? 'Today' : nice(d)}</b><span>${rows[d].join('<br>')}</span>`))); m.append(g);
}
function progress(m) {
  const p = CORE.map(power), c = v => p.filter(x => x == v).length, st = L.streak(S.days, now());
  m.append(el('h1', '', 'Progress'), el('div', 'big3', `<div><b>${c(2)}</b>solid</div><div><b>${c(1)}</b>shaky</div><div><b>${c(0)}</b>to learn</div>`));
  m.append(el('p', '', `${S.pts} points, level ${L.level(S.pts).n}. ${st.n} day streak. ${st.skip ? 'Your free skip for this week is unused.' : 'You have used this week\'s free skip.'}`));
  const bad = learnt().flatMap(l => qs(l).filter(q => usable(q) && L.weak(S.items[q.id], now())));
  m.append(el('h2', '', 'Needs work'));
  if (bad.length) { bad.slice(0, 8).forEach(q => m.append(el('p', 'sm', q.id.slice(0, 3) + ' ' + (q.t == 'spot' ? 'Find the mistake: ' + q.parts.join(' ') : q.q)))); m.append(btn('go', `<span>Practise these</span><span>${Math.min(bad.length, 12)}</span>`, () => run('Practice', bad.slice(0, 12), 'review'))) }
  else m.append(el('p', 'sm', learnt().length ? 'Nothing shaky right now.' : 'Anything you get wrong will show up here.'));
  m.append(el('h2', '', 'Backup'), el('p', 'sm', 'Progress, live project notes and practice answers are kept only on this device. Save a file now and then, or to move between your phone and laptop.'));
  const msg = el('p', 'sm'); msg.setAttribute('role', 'status');
  m.append(btn('', 'Save a backup', async () => {
    const name = `mpl-backup-${now()}.json`, f = new File([JSON.stringify(S)], name, { type: 'application/json' });
    try { if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); msg.textContent = 'Backup shared.'; return } } catch (e) { if (e.name == 'AbortError') return }
    const a = el('a'); a.href = URL.createObjectURL(f); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); msg.textContent = 'Backup saved to your downloads.';
  }));
  const inp = el('input'); inp.type = 'file'; inp.accept = '.json,application/json'; inp.hidden = true;
  inp.onchange = async () => {
    let d; try { d = JSON.parse(await inp.files[0].text()) } catch { } inp.value = '';
    if (!valid(d)) { msg.textContent = 'That file isn\'t a backup from this app. Nothing changed.'; return }
    msg.textContent = `Replace what is here (${S.pts} points) with the backup (${d.pts} points)?`;
    msg.append(btn('go', 'Replace', () => { S = { ...fresh(), ...d }; save(); page('Home') }));
  };
  m.append(btn('', 'Load a backup', () => inp.click()), inp, msg);
}

/* Sessions */
const lesson = id => { const l = LESSONS.find(x => x.id == id); run(l.title, l.steps, 'lesson', l) };
const review = () => run('Review', due().slice(0, 12), 'review');
const test = k => { const pool = LESSONS.filter(l => l.steps && (k ? l.k == k : S.done[l.id])).flatMap(qs).filter(usable); run(k ? 'Topic test' : 'Mixed test', shuffle(pool).slice(0, 12), 'test', k) };
function run(title, steps, mode, ref) {
  const queue = [...steps], seen = {}; let i = 0, right = 0, pts = 0;
  const lv = L.level(S.pts).n;
  const next = () => { i++; i < queue.length ? show() : finish() };
  function frame() {
    app.replaceChildren(); const p = el('div', 'prog'); const x = btn('', '&times;', () => page('Home')); x.setAttribute('aria-label', 'Leave ' + title);
    p.append(x, el('div', 'xp', `<i style="width:${i / queue.length * 100}%"></i>`)); const m = el('main', 'slide'); app.append(p, m); return m;
  }
  function show() {
    const s = queue[i]; if (s.t == 'own' && !usable(s)) return next();
    const m = frame(); if (s.note) return ask(s, m);
    if (!s.id) { m.append(el('div', 'card', `<h1>${s.h}</h1><p>${s.p}</p>${s.s ? `<p class="src">From: ${s.s}</p>` : ''}`)); const b = btn('go', '<span>Got it</span>', next); m.append(b); b.focus({ preventScroll: true }); return }
    m.append(el('p', 'ask', s.q)); let over = false;
    ASK[s.t](s, m, ok => { if (over) return; over = true; feedback(s, m, ok) });
  }
  function ask(s, m) { // the learner's own notes, kept on the device
    m.append(el('p', 'ask', s.q), el('p', 'sm', s.tip)); const a = el('textarea'); a.rows = 6; a.value = S.live[s.note] || ''; a.setAttribute('aria-label', s.q);
    const b = btn('go', '', next), n = () => b.innerHTML = a.value.trim() ? '<span>Save and carry on</span>' : '<span>Skip for now</span>'; a.oninput = () => { S.live[s.note] = a.value; save(); n() }; n(); m.append(a, b);
  }
  function feedback(s, m, ok) {
    m.querySelectorAll('button,input').forEach(b => b.disabled = true);
    const first = !(s.id in seen), prev = S.items[s.id];
    const settle = good => {
      if (first) { seen[s.id] = good; S.items[s.id] = L.grade(prev, good, now()) }
      const add = good ? first ? 10 : 5 : 0; pts += add; S.pts += add; if (good && first) right++;
      if (!good && mode != 'test') queue.push(s); save(); return add;
    };
    let gained = settle(ok);
    const f = el('div', 'fb' + (ok ? ' y' : '')); f.setAttribute('role', 'status');
    f.append(el('div', 'row', `<h2>${ok ? 'Right' : 'Not quite'}</h2><b>${gained ? '+' + gained : ''}</b>`));
    if (s.t == 'type' && !ok) f.append(el('p', '', 'Answer: ' + s.a[0])); if (s.t == 'num' && !ok) f.append(el('p', '', 'Answer: ' + s.unit + s.a));
    if (s.why) f.append(el('p', '', s.why));
    const b = btn('go', '<span>Next</span>', next); f.append(b);
    if (s.t == 'type' && !ok) f.append(btn('alt', 'I had that right', () => { if (mode != 'test') queue.pop(); settle(true); next() }));
    app.append(f); m.scrollTop = m.scrollHeight; b.focus({ preventScroll: true });
  }
  function finish() {
    const total = Object.keys(seen).length, pc = Math.round(right / (total || 1) * 100), gaps = steps.filter(s => s.note && !(S.live[s.note] || '').trim()).length; let head = 'Done', text = `${right} of ${total} right first time.`, grew;
    if (gaps) { head = 'Saved'; text = `${gaps} still to fill in. Come back when you have a minute.` }
    else if (mode == 'lesson') { if (!S.done[ref.id]) { S.done[ref.id] = now(); pts += 20; S.pts += 20 } grew = ref.id; head = power(ref) == 2 ? 'Built' : 'Scaffolding up'; if (power(ref) == 1) text += ' The shaky ones come back tomorrow.' }
    if (mode == 'test') {
      if (ref) { const o = S.tests[ref]; const pass = pc >= 80; if (pass && !passed(ref)) { pts += 50; S.pts += 50 } S.tests[ref] = { best: Math.max(pc, o ? o.best : 0), date: o && o.best >= 80 ? o.date : now() }; head = pass ? 'Signed off' : pc + '%'; text += pass ? '' : ' You need 80% to sign off this storey.' } else head = pc + '%';
    }
    S.days[now()] = 1; save();
    app.replaceChildren(); const m = el('main'), v = L.level(S.pts); app.append(m);
    m.append(el('div', 'row', `<h1>${head}</h1><h2>+${pts}</h2>`), el('p', '', text), el('div', 'draw', building(grew)));
    m.append(el('p', '', v.n > lv ? `<b>Level up. You are now level ${v.n}.</b>` : `Level ${v.n}, ${v.to - S.pts} points to the next.`), el('div', '', levelBar()));
    const b = btn('go', '<span>Back to site</span>', () => page('Home')); m.append(b); b.focus({ preventScroll: true });
  }
  if (!queue.length) return page('Home'); show();
}

/* Question types. Each calls done(true or false) once. */
const ASK = {
  mc(s, m, done) {
    const g = el('div', 'opts'); let good;
    shuffle(s.o.map((t, i) => [t, i])).forEach(([t, i]) => { const b = btn('', t, () => { if (i) b.classList.add('no'); good.classList.add('ok'); done(!i) }); if (!i) good = b; g.append(b) }); m.append(g);
  },
  spot(s, m, done) {
    const g = el('div', 'opts spot'), bs = s.parts.map((t, i) => btn('', t, () => { if (i != s.a) bs[i].classList.add('no'); bs[s.a].classList.add('ok'); done(i == s.a) })); g.append(...bs); m.append(g);
  },
  type(s, m, done, check = v => L.typed(v, s.a)) {
    const f = el('form', 'opts'), i = el('input'); i.type = 'text'; i.autocomplete = 'off'; i.autocapitalize = 'off'; i.spellcheck = false; i.setAttribute('autocorrect', 'off'); i.setAttribute('aria-label', 'Your answer'); if (s.t == 'num') i.inputMode = 'decimal';
    const b = el('button', 'go', '<span>Check</span>'); f.append(i, b); f.onsubmit = e => { e.preventDefault(); if (i.disabled || !i.value.trim()) return; i.blur(); const ok = check(i.value); i.classList.add(ok ? 'ok' : 'no'); done(ok) }; m.append(f); i.focus({ preventScroll: true });
  },
  num(s, m, done) { ASK.type(s, m, done, v => L.number(v) === s.a) },
  order(s, m, done) {
    const g = el('div', 'opts ord'); let n = 0, miss = 0;
    shuffle(s.items.map((t, i) => [t, i])).forEach(([t, i]) => { const b = btn('', `<b></b><span>${t}</span>`, () => { if (b.classList.contains('ok')) return; if (i == n) { b.classList.remove('no'); b.classList.add('ok'); b.firstChild.textContent = ++n; if (n == s.items.length) done(miss < 2) } else { miss++; b.classList.add('no'); setTimeout(() => b.classList.contains('ok') || b.classList.remove('no'), 350) } }); g.append(b) }); m.append(g);
  },
  match(s, m, done) {
    const g = el('div', 'opts two'), A = shuffle(s.pairs.map((p, i) => i)), B = shuffle(A); let sel = null, n = 0, miss = 0;
    const tap = (b, i, side) => {
      if (b.classList.contains('ok')) return;
      if (!sel || sel.side == side) { sel && sel.b.classList.remove('pick'); b.classList.add('pick'); sel = { b, i, side }; return }
      const o = sel; sel = null; o.b.classList.remove('pick');
      if (o.i == i) { o.b.classList.add('ok'); b.classList.add('ok'); if (++n == s.pairs.length) done(miss < 2) }
      else { miss++;[o.b, b].forEach(x => { x.classList.add('no'); setTimeout(() => x.classList.remove('no'), 350) }) }
    };
    A.forEach((a, r) => { const x = btn('', s.pairs[a][0], () => tap(x, a, 0)), y = btn('', s.pairs[B[r]][1], () => tap(y, B[r], 1)); g.append(x, y) }); m.append(g);
  },
  own(s, m, done) {
    const b = btn('go', '<span>Show my notes</span>', () => {
      b.remove(); const t = el('p', 'mine pre'); t.textContent = S.live[s.n]; const g = el('div', 'opts two'); g.append(btn('', 'I missed some', () => done(false)), btn('', 'I had it', () => done(true))); m.append(t, g);
    }); m.append(b);
  },
  sketch(s, m, done) {
    const b = btn('go', '<span>Show the answer</span>', () => {
      b.remove(); m.querySelector('.ask').style.margin = 0; m.append(el('div', '', DIAGRAMS[s.d]), el('p', '', 'Tick what you had.'));
      const g = el('div'); s.marks.forEach(t => g.append(el('label', 't', `<input type="checkbox"><span>${t}</span>`)));
      m.append(g, btn('go', '<span>Mark it</span>', () => done(g.querySelectorAll(':checked').length / s.marks.length >= .75)));
    }); m.append(b);
  }
};
document.addEventListener('visibilitychange', () => { if (!document.hidden && app.querySelector('nav') && tab != 'Progress') page(tab) });
page('Home');
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
}
