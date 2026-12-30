// Who is accountable: the rows of the block on each line page, and of the page for all four lines (/who/).
// The facts are in who{} in each line's data file. The companies that build stations come from the stations.
import { D } from './data.js';
import { words } from './format.js';

export const JOBS = { agency: 'Government agency', funding: 'Funding', contractors: 'Contractors', operator: 'Operator', approval: 'Approval', audit: 'Audit' };
const NOT_CHOSEN = 'Not chosen yet';

// Logos, all in the public domain on Wikimedia Commons. A name with no free logo there shows none.
const COMMONS = 'https://upload.wikimedia.org/wikipedia/commons/';
// Some drawings are heavy (the coat of arms is 890 KB), so for those the address is for a small picture of the logo.
const LOGOS = {
  'Department of Transportation (DOTr)': 'e/e5/Department_of_Transportation_%28Philippines%29.svg',
  'Light Rail Transit Authority (LRTA)': '3/39/Lrtalogo.svg',
  'Japan (JICA)': 'thumb/5/5b/Japan_International_Cooperation_Agency_logo.svg/120px-Japan_International_Cooperation_Agency_logo.svg.png',
  'Asian Development Bank (ADB)': '4/43/Asian_Development_Bank_logo.svg',
  'Philippine government': 'thumb/8/84/Coat_of_arms_of_the_Philippines.svg/120px-Coat_of_arms_of_the_Philippines.svg.png',
  'San Miguel Corporation': 'thumb/b/bc/San_Miguel_Corporation_logo.svg/120px-San_Miguel_Corporation_logo.svg.png',
  'Light Rail Manila Corporation (LRMC)': 'f/ff/LRMC_logo.svg',
  'Commission on Audit (COA)': 'thumb/0/0a/Commission_on_Audit.svg/120px-Commission_on_Audit.svg.png',
  'Hyundai Rotem': 'b/b8/Hyundai_Rotem_logo.svg',
  Bouygues: '6/62/Bouygues_logo.svg',
  Alstom: '1/1c/Alstom_logo.svg',
};

// A name with a hyphen stays on one line.
const whole = t => t.replace(/(J|Dong)-(?=Trec|ah)/g, '$1-\u2060');
const item = w => ({ ...w, name: whole(w.name), logo: LOGOS[w.name] && COMMONS + LOGOS[w.name], none: w.name === NOT_CHOSEN });

// The companies that build one station: { name, none }, or null when no source names them.
export const notChosen = s => /^(Not yet|None)/.test(s.contractor || '');
const ROLE = / \((?:formerly [^)]*|civil works|signalling)\)/g;
const names = s => words(s.contractor.replace(ROLE, '').split(' / '));
export function builderOf(s) {
  if (!s.packageId || !s.contractor) return null;
  return notChosen(s) ? { name: NOT_CHOSEN, none: true } : { name: whole(names(s)), none: false };
}

// The same companies on the station's own page, one per row. That page is the full record, so it keeps the dates and the former names.
export const builderRows = s => notChosen(s) ? [s.contractor.replace(/^(Not yet awarded|None appointed)/, NOT_CHOSEN)]
  : s.contractor.replace(/ \((civil works|signalling)\)/g, '').split(' / ').map(whole);

// All of them, each one once, in the order of the line, with its stations. A package with no company yet is a row of its own.
function builders(L) {
  const rows = new Map();
  L.stations.forEach((s, i) => {
    const by = builderOf(s);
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
const brief = ({ job, items }) => items.map(({ name, logo, none, before, after, sub }) => ({ name, logo, none, before, after, sub: job === 'operator' ? undefined : sub }));
// The menu calls the subway MMSP. Its page title says more.
export const whoLines = D.lines.map(L => ({ href: '/' + L.id + '/', name: L.id === 'mmsp' ? L.name : L.shortName }));
export const whoAll = Object.values(JOBS).map((label, r) => {
  const all = D.lines.length, rows = D.lines.map(L => { const row = whoRows(L)[r]; return row.contractors ? { href: '/' + L.id + '/#contractors' } : { items: brief(row) }; });
  const same = a => b => JSON.stringify(a) === JSON.stringify(b);
  const shared = rows[0].items ? rows[0].items.filter(w => rows.every(c => c.items && c.items.some(same(w)))) : [];
  const cells = shared.length ? [{ items: shared, at: 0, span: all }] : [];
  rows.forEach((row, i) => {
    const cell = row.items ? { items: row.items.filter(w => !shared.some(same(w))) } : row;
    if (cell.items && !cell.items.length) return;
    const key = JSON.stringify(cell), last = cells.at(-1);
    if (last && last.key === key && last.at + last.span === i) last.span++; else cells.push({ ...cell, key, at: i, span: 1 });
  });
  // On a phone each cell has the names of its lines above it. A row that is the same for all four does not need them.
  return { label, cells: cells.map(c => ({ ...c, every: cells.length === 1 && c.span === all, lines: c.span === all ? 'All four lines' : words(whoLines.slice(c.at, c.at + c.span).map(l => l.name)) })) };
});
