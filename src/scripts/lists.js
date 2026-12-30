// Filters and Show more for the news, sources and videos pages (src/components/lists/List.astro).
// Every choice is kept in the address: ?q= ?line= ?topic= ?confirmed=1.
import { holdClicks } from './hold-clicks.js';

const $ = id => document.getElementById(id);
const root = $('list'), form = $('filters'), more = $('more');
const FIRST = +root.dataset.first, STEP = 40, KEYS = ['q', 'line', 'topic', 'confirmed'];
const asked = new URLSearchParams(location.search);
const state = Object.fromEntries(KEYS.map(k => [k, asked.get(k) || '']));
// A line or topic the page does not have is ignored.
['line', 'topic'].forEach(k => { if (![...form[k].options].some(o => o.value === state[k])) state[k] = ''; });
let extra = 0, loading = false;
const sections = [...root.querySelectorAll('section')];
const rows = [...root.querySelectorAll('.lrow')].map(li => ({
  li, lines: li.dataset.lines.split(' '), topic: li.dataset.topic,
  unconfirmed: 'unconfirmed' in li.dataset, text: [li.textContent, li.querySelector('a').title, li.dataset.find].join(' ').toLowerCase(),
}));

function draw() {
  const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = rows.filter(r => (!state.line || r.lines.includes(state.line)) && (!state.topic || r.topic === state.topic) && !(state.confirmed && r.unconfirmed) && words.every(w => r.text.includes(w)));
  const shown = new Set(hits.slice(0, FIRST + extra)), left = hits.length - shown.size;
  rows.forEach(r => { r.li.hidden = !shown.has(r); });
  sections.forEach(s => { s.hidden = !s.querySelector('.lrow:not([hidden])'); });
  more.hidden = !left; more.textContent = 'Show ' + Math.min(left, STEP) + ' more';
  $('none').hidden = hits.length > 0 || loading;
  $('found').textContent = hits.length || !loading ? hits.length + ' found' : '';
  // Only when it differs, or typing a space would move the cursor.
  if (form.q.value.trimStart() !== state.q) form.q.value = state.q;
  form.line.value = state.line; form.topic.value = state.topic; form.confirmed.checked = !!state.confirmed;
  $('clear').classList.toggle('on', KEYS.some(k => state[k]));
  // What is on, in words, for a phone, where the filters are closed at first.
  const on = [...['line', 'topic'].filter(k => state[k]).map(k => form[k].selectedOptions[0].text), state.confirmed && 'Hide unconfirmed'].filter(Boolean);
  $('on').hidden = !on.length; $('on').querySelector('span').textContent = on.join(', ');
}

function set(changes) {
  Object.assign(state, changes); extra = 0;
  draw();
  const p = new URLSearchParams(); KEYS.forEach(k => { if (state[k]) p.set(k, state[k]); });
  history.replaceState(null, '', location.pathname + (p.size ? '?' + p : ''));
}

// The news summaries are in a file of their own, fetched when a reader is about to search. Until it is here, and if it
// cannot load, the search has the words in the page. The next time the box is used, it tries again.
async function addWords() {
  const file = root.dataset.words;
  if (!file || loading) return;
  loading = true;
  try {
    const r = await fetch(file);
    if (!r.ok) throw r.status;
    (await r.json()).forEach((note, i) => { rows[i].text += ' ' + note.toLowerCase(); });
    delete root.dataset.words;
  } catch {}
  loading = false;
  draw();
}

form.q.addEventListener('focus', addWords);
form.addEventListener('submit', e => e.preventDefault());
form.addEventListener('input', () => set({ q: form.q.value.trimStart(), line: form.line.value, topic: form.topic.value, confirmed: form.confirmed.checked ? '1' : '' }));
form.querySelectorAll('.lf-clear').forEach(b => b.addEventListener('click', () => { set({ q: '', line: '', topic: '', confirmed: '' }); form.q.focus({ preventScroll: true }); }));
$('open').addEventListener('click', e => { const b = e.currentTarget; b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); });
more.addEventListener('click', () => {
  const before = new Set(rows.filter(r => !r.li.hidden));
  extra += STEP; draw(); holdClicks();
  rows.find(r => !r.li.hidden && !before.has(r))?.li.querySelector('a').focus({ preventScroll: true });
});

if (state.q || document.activeElement === form.q) addWords();
draw();
document.documentElement.classList.remove('lp-js', 'lp-wait');
