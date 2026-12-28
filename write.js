// Writing practice: pick a question, plan or write against the clock, then mark it. Uses helpers passed in by app.js.
const makeWriting = ({ el, btn, app, S, save, now, page, nice, L }) => {
  const Q = id => WRITING.find(w => w.id == id), topic = k => TOPICS.find(t => t.k == k).name;
  const BOXES = ['Main points from the lectures', 'What goes beyond them', 'Links and your own experience', 'Your diagram'];
  const words = t => (t.match(/\S+/g) || []).length;
  const done = (mode, ks) => S().essays.some(e => e.mode == mode && Q(e.q) && ks.includes(Q(e.q).k));
  const tasks = () => L.writing(WRITE_PLAN.filter(([, m, ks]) => !done(m, ks)), now(), S().essays.some(e => e.date == now()))
    .map(([d, m, ks]) => ({ d, m, ks, text: (m == 'plan' ? '5-minute plan: ' : 'Full answer: ') + ks.map(topic).join(' or ') }));
  function screen(leave) {
    app.replaceChildren(); const p = el('div', 'prog'), x = btn('', '&times;', leave); x.setAttribute('aria-label', 'Leave writing');
    const m = el('main', 'slide'); p.append(x); app.append(p, m); return [m, p];
  }
  const back = () => page('Write');
  function list(m) {
    m.append(el('h1', '', 'Write'), el('p', '', 'In the exam you answer 2 of 4 questions, about 500 to 750 words each, and you have 24 hours. So practise good plans and strong evidence, not speed. These questions were made for this app. They are not past papers.'));
    const D = S().draft; if (D && Q(D.q)) m.append(btn('go', '<span>Carry on writing</span>', write));
    TOPICS.filter(t => !t.opt).forEach(t => { m.append(el('h2', '', t.name)); const g = el('div', 'list'); WRITING.filter(w => w.k == t.k).forEach(w => g.append(btn('', `<span>${w.q}</span>`, () => choose(w.id)))); m.append(g) });
    if (S().essays.length) {
      m.append(el('h2', '', 'Your answers')); const g = el('div', 'list');
      S().essays.map((e, i) => [e, i]).reverse().forEach(([e]) => { if (Q(e.q)) g.append(btn('', `<span>${topic(Q(e.q).k)}, ${e.mode == 'plan' ? 'plan' : e.words + ' words'}</span><span class="st">${nice(e.date)}, ${e.score}/${e.of}</span>`, () => view(e))) }); m.append(g);
    }
  }
  function choose(id) {
    const w = Q(id), [m] = screen(back); m.append(el('p', 'ask', w.q));
    const mins = [60, 90, 120].includes(S().mins) ? S().mins : 90, seg = el('div', 'seg');
    [60, 90, 120].forEach(n => { const b = btn('', n + ' min', () => { S().mins = n; save(); choose(id) }); b.setAttribute('aria-pressed', n == mins); seg.append(b) });
    const start = (mode, n) => () => {
      if (S().draft && S().draft.text.some(t => t.trim()) && !m.dataset.sure) { m.dataset.sure = 1; note.textContent = 'You have an unfinished answer. Starting this one replaces it. Tap again to go ahead.'; return }
      S().draft = { q: id, mode, end: Date.now() + n * 6e4, text: mode == 'plan' ? ['', '', '', ''] : [''] }; save(); write();
    };
    const note = el('p', 'sm'); note.setAttribute('role', 'status');
    m.append(note, btn('go', '<span>Plan it</span><span>5 min</span>', start('plan', 5)), btn('go w', `<span>Full answer</span><span>${mins} min</span>`, start('full', mins)), el('p', 'sm', 'A first draft. The clock is only there to keep you moving. You will have far longer on the day.'), seg);
  }
  function write() {
    const D = S().draft, w = Q(D.q), [m, p] = screen(back), clock = el('b', 'clock'); clock.setAttribute('role', 'timer'); p.append(clock);
    m.append(el('p', 'ask small', w.q));
    const tick = () => { if (!clock.isConnected) return clearInterval(t); const s = Math.ceil((D.end - Date.now()) / 1000); clock.textContent = s > 0 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : 'Time\'s up'; clock.classList.toggle('low', s <= 60) }, t = setInterval(tick, 500); tick();
    const count = el('p', 'sm');
    const area = (i, label, big) => { const l = el('label', 'area', `<span>${label}</span>`), a = el('textarea'); a.value = D.text[i]; a.rows = big ? 14 : 3; const n = () => { if (big) count.textContent = words(a.value) + ' words. Aim for 500 to 750.' }; a.oninput = () => { D.text[i] = a.value; n(); save() }; n(); l.append(a); m.append(l) };
    if (D.mode == 'plan') BOXES.forEach((b, i) => area(i, b));
    else {
      const pl = S().essays.filter(e => e.q == D.q && e.mode == 'plan').pop();
      if (pl) { const d = el('details', '', '<summary>Your plan</summary>'); pl.text.forEach((t, i) => { const x = el('p', 'sm pre'); x.textContent = BOXES[i] + ': ' + (t || 'nothing written'); d.append(x) }); m.append(d) }
      area(0, 'Your answer', true); m.append(count);
    }
    m.append(el('p', 'sm', 'You can write on paper instead. The clock keeps going if you leave.'), btn('go', '<span>Finish and mark it</span>', mark));
  }
  function mark() {
    const D = S().draft, w = Q(D.q), [m] = screen(write), groups = [['Content', w.c], ['Beyond content', w.b], ['Connections', w.l], ['Diagram', [w.d + (D.mode == 'plan' ? ': planned' : ': drawn and labelled')]]];
    m.append(el('h1', '', 'Mark it'), el('p', '', 'Tick only what is really there. Nobody else sees this.'));
    if (D.text.some(t => t.trim())) { const d = el('details', '', '<summary>Read it back</summary>'); D.text.forEach(t => { const x = el('p', 'sm pre'); x.textContent = t; d.append(x) }); m.append(d) }
    groups.forEach(([h, items], gi) => { m.append(el('h2', '', h)); const g = el('div'); items.forEach(t => g.append(el('label', 't', `<input type="checkbox" data-g="${gi}"><span>${t}</span>`))); m.append(g) });
    m.append(btn('go', '<span>Save my marks</span>', () => {
      const all = [...m.querySelectorAll('input')], score = all.filter(x => x.checked).length, n = words(D.text.join(' ')), pts = D.mode == 'plan' ? 20 : 60;
      const rate = groups.map(([h], i) => { const b = all.filter(x => x.dataset.g == i); return [h, b.filter(x => x.checked).length / b.length] }).sort((a, b) => a[1] - b[1])[0];
      S().essays.push({ q: D.q, mode: D.mode, date: now(), words: n, score, of: all.length, text: D.text }); S().draft = null; S().pts += pts; S().days[now()] = 1; save();
      const [r] = screen(back); r.append(el('div', 'row', `<h1>${score} of ${all.length}</h1><h2>+${pts}</h2>`), el('p', '', rate[1] == 1 ? 'You ticked everything. Try the other question on this topic next.' : `Work on this next: <b>${rate[0].toLowerCase()}</b>.`));
      if (D.mode == 'full' && n && (n < 500 || n > 750)) r.append(el('p', '', `${n} words. The target is 500 to 750.`));
      const b = btn('go', '<span>Done</span>', back); r.append(b); b.focus({ preventScroll: true });
    }));
  }
  function view(e) {
    const w = Q(e.q), [m] = screen(back); m.append(el('p', 'ask small', w.q), el('p', '', `${nice(e.date)}. You gave it ${e.score} of ${e.of}.`));
    e.text.forEach((t, i) => { if (e.mode == 'plan') m.append(el('h2', '', BOXES[i])); const x = el('p', 'pre'); x.textContent = t || 'Nothing typed.'; m.append(x) });
    m.append(btn('go', '<span>Have another go</span>', () => choose(e.q)));
  }
  const open = ks => { const w = WRITING.filter(x => ks.includes(x.k)); choose((w.find(x => !S().essays.some(e => e.q == x.id)) || w[0]).id) };
  return { list, tasks, open };
};
