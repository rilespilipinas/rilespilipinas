// Who is accountable: the rows of the block on each line page, and of the page for all four lines (/who/).
// The facts are in who{} in each line's data file. The companies that build stations come from the stations.
import { D } from './data.js';

export const JOBS = { agency: 'Government agency', funding: 'Funding', contractors: 'Contractors', operator: 'Operator', approval: 'Approval', audit: 'Audit' };
const NOT_CHOSEN = 'Not chosen yet';

// Logos, all in the public domain on Wikimedia Commons. A name with no free logo there shows none.
const COMMONS = 'https://upload.wikimedia.org/wikipedia/commons/';
const LOGOS = {
  'Department of Transportation (DOTr)': 'e/e5/Department_of_Transportation_%28Philippines%29.svg',
  'Light Rail Transit Authority (LRTA)': '3/39/Lrtalogo.svg',
  'Japan (JICA)': '5/5b/Japan_International_Cooperation_Agency_logo.svg',
  'Asian Development Bank (ADB)': '4/43/Asian_Development_Bank_logo.svg',
  // The drawing itself is 890 KB, so this one is a small picture of it.
  'Philippine government': 'thumb/8/84/Coat_of_arms_of_the_Philippines.svg/120px-Coat_of_arms_of_the_Philippines.svg.png',
  'San Miguel Corporation': 'b/bc/San_Miguel_Corporation_logo.svg',
  'Light Rail Manila Corporation (LRMC)': 'f/ff/LRMC_logo.svg',
  'Commission on Audit (COA)': '0/0a/Commission_on_Audit.svg',
  'Hyundai Rotem': 'b/b8/Hyundai_Rotem_logo.svg',
  Bouygues: '6/62/Bouygues_logo.svg',
  Alstom: '1/1c/Alstom_logo.svg',
};

const and = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
// A name with a hyphen stays on one line.
const whole = t => t.replace(/(J|Dong)-(?=Trec|ah)/g, '$1-\u2060');
const item = w => ({ ...w, name: whole(w.name), logo: LOGOS[w.name] && COMMONS + LOGOS[w.name], none: w.name === NOT_CHOSEN });

// The companies that build one station: { name, none }, or null when no source names them.
// A station where two contracts meet names the companies of both.
const open = s => /^(Not yet|None)/.test(s.contractor || '');
const names = s => and(s.contractor.replace(/ \(formerly [^)]*\)/g, '').split(' / '));
export function builderOf(L, s) {
  if (!s.packageId || !s.contractor) return null;
  if (open(s)) return { name: NOT_CHOSEN, none: true };
  const codes = s.packageId.split(' (')[0].split(' or ');
  return { none: false, name: whole(codes.length < 2 ? names(s) : codes.map(c => {
    const own = L.stations.find(x => x.packageId === c);
    if (!own) throw new Error('No station has contract package ' + c + ' alone, so ' + s.name + ' cannot name its companies');
    return names(own);
  }).join(', or ')) };
}

// All of them, each one once, in the order of the line, with its stations. A package with no company yet is a row of its own.
function builders(L) {
  const rows = new Map();
  L.stations.forEach((s, i) => {
    const by = builderOf(L, s);
    if (!by) return;
    const key = by.none ? s.packageId : by.name;
    if (!rows.has(key)) rows.set(key, { ...by, runs: [], extra: by.none && Object.values(L.who).find(w => w.packageId === s.packageId) });
    const { runs } = rows.get(key), last = runs.at(-1);
    if (last && last.end === i - 1) { last.names.push(s.name); last.end = i; } else runs.push({ names: [s.name], end: i });
  });
  return [...rows.values()].map(({ name, none, runs, extra }) => ({
    name, none,
    subs: [[runs.flatMap(r => r.names).length > 1 ? 'Stations' : 'Station', runs.map(r => r.names.length > 2 ? r.names[0] + ' to ' + r.names.at(-1) : r.names.join(', ')).join(', ')], extra && extra.sub].filter(Boolean),
  }));
}

// A line with many contract packages keeps its contractors in a list that opens. On the others the names are in the row.
export const longList = L => new Set(L.stations.map(s => s.packageId)).size > 4;

// The block on a line page: [{ label, items }], or { label, contractors } for a list that opens.
export function whoRows(L) {
  return Object.entries(JOBS).map(([job, label]) => {
    const own = Object.values(L.who).filter(w => w.job === job && w.name);
    if (job === 'contractors' && longList(L)) return { job, label, contractors: [...builders(L), ...own.map(w => ({ name: whole(w.name), none: false, subs: [w.sub] }))] };
    return { job, label, items: own.map(item) };
  });
}

// The page for all four lines. A name that holds for lines side by side shows once and runs across them.
// It leaves out what each line's own page explains: the pop-ups, the dates and the interested companies.
// Where two agencies are in charge it shows the first one, with its pop-up, which names the other.
function brief({ job, items }) {
  const two = job === 'agency' && items.length > 1;
  return (two ? items.slice(0, 1) : items).map(({ name, logo, none, before, after, sub, tip }) => ({ name, logo, none, before, after, sub: job === 'operator' ? undefined : sub, tip: two ? tip : undefined }));
}
// The menu calls the subway MMSP. Its page title says more.
export const whoLines = D.lines.map(L => ({ href: '/' + L.id + '/', name: L.id === 'mmsp' ? L.name : L.shortName }));
export const whoAll = Object.values(JOBS).map((label, r) => {
  const cells = [];
  D.lines.forEach((L, i) => {
    const row = whoRows(L)[r], cell = row.contractors ? { href: '/' + L.id + '/#contractors' } : { items: brief(row) };
    const key = JSON.stringify(cell), last = cells.at(-1);
    if (last && last.key === key) last.span++; else cells.push({ ...cell, key, at: i, span: 1 });
  });
  return { label, cells: cells.map(c => ({ ...c, every: c.span === D.lines.length, lines: c.span === D.lines.length ? 'All four lines' : and(whoLines.slice(c.at, c.at + c.span).map(l => l.name)) })) };
});
