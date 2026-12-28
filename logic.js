// Rules with no screen code, so they can be tested on their own. Dates are local 'YYYY-MM-DD' strings.
const Logic = (() => {
  const LEARN_BY = '2027-01-17', END = '2027-01-24', GAPS = [1, 1, 2, 4, 7, 12];
  const num = d => { const [y, m, a] = d.split('-').map(Number); return Date.UTC(y, m - 1, a) / 864e5 };
  const str = n => new Date(n * 864e5).toISOString().slice(0, 10);
  const add = (d, n) => str(num(d) + n), diff = (a, b) => num(b) - num(a);
  const today = (t = new Date()) => [t.getFullYear(), t.getMonth() + 1, t.getDate()].map(x => String(x).padStart(2, '0')).join('-');
  const week = d => Math.floor((num(d) + 3) / 7); // weeks start on Monday

  // Days in a row, with one missed day forgiven per week. Today only counts once it is done.
  function streak(days, now) {
    const first = Object.keys(days).sort()[0]; if (!first) return { n: 0, skip: true };
    let n = 0, used = {}, d = days[now] ? now : add(now, -1), pending = [];
    for (; d >= first; d = add(d, -1)) {
      if (days[d]) { n++; pending.forEach(w => used[w] = 1); pending = [] }
      else { const w = week(d); if (used[w] || pending.includes(w)) break; pending.push(w) }
    }
    return { n, skip: !used[week(now)] && !pending.includes(week(now)) };
  }

  // Spaced review: right answers wait longer each time, wrong ones return tomorrow.
  function grade(it, ok, now) {
    it = it || { box: 0 };
    if (!ok) return { box: 0, ok: false, last: now, due: add(now, 1) };
    const box = it.last === now ? it.box : Math.min(it.box + 1, 5);
    return { box, ok: true, last: now, due: it.last === now && !it.ok ? add(now, 1) : add(now, GAPS[box]) };
  }
  const weak = (it, now) => !it || !it.ok || diff(it.due, now) >= 3;
  // 0 = not started, 1 = shaky (scaffolding), 2 = solid
  function strength(ids, items, done, now) {
    if (!done) return 0;
    return ids.filter(i => weak(items[i], now)).length / ids.length > .2 ? 1 : 2;
  }

  // Spread whatever is left over the days that are left. Missing days just re-runs this.
  function plan(units, now, doneToday) {
    const start = doneToday ? add(now, 1) : now, end = start <= LEARN_BY ? LEARN_BY : END, rows = {};
    const n = Math.max(1, diff(start, end) + 1), L = units.length;
    units.forEach((u, i) => { const d = add(start, L <= n ? i : Math.floor(i * n / L)); (rows[d] = rows[d] || []).push(u) });
    const rate = L / n;
    return { rows, rate, pace: !L ? 'done' : start > LEARN_BY ? 'late' : rate <= 1.35 ? 'on' : rate <= 2.2 ? 'full' : 'tight' };
  }

  // Writing jobs keep their date. Missed ones move to the next free day, never past the last day.
  function writing(tasks, now, doneToday) {
    let from = doneToday ? add(now, 1) : now;
    return tasks.map(([d, ...rest]) => { d = d > from ? d : from; if (d > END) d = END; from = add(d, 1); return [d, ...rest] });
  }

  const level = p => { let n = 1; while (p >= 40 * n * (n + 1)) n++; return { n, from: 40 * n * (n - 1), to: 40 * n * (n + 1) } };
  const clean = s => String(s).toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/^(the|a|an) /, '').trim().replace(/\s+/g, ' ');
  function near(a, b) { // allows one typo in longer words
    if (a === b) return true;
    if (b.length < 6 || Math.abs(a.length - b.length) > 1) return false;
    let i = 0, x = a.length - 1, y = b.length - 1;
    while (i < a.length && a[i] === b[i]) i++;
    while (x >= i && y >= i && a[x] === b[y]) { x--; y-- }
    return x - i <= 0 && y - i <= 0 || x - i === 1 && y - i === 1 && a[i] === b[y] && a[x] === b[i];
  }
  const typed = (s, answers) => answers.some(a => near(clean(s), clean(a)));
  const number = s => { const m = String(s).replace(/[£,\s]/g, ''); return /^-?\d+(\.\d+)?$/.test(m) ? Number(m) : NaN };
  return { LEARN_BY, END, add, diff, today, streak, grade, weak, strength, plan, writing, level, typed, number };
})();
if (typeof module !== 'undefined') module.exports = Logic;
