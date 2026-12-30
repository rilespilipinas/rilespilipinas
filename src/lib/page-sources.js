// The Sources block at the bottom of the home, line and station pages and Who is accountable: each fact the page shows, with the sources behind it.
// The page body has no ? and no source links, so a fact that carries a ? has it here.
// A group is { title, rows }. A row is one or more facts that share the same sources:
// { label, name, note, mark, sources: [{ href, text, tip, date, mark }] }.
//   label  what the page calls the fact, such as Built. The page shows the value, so it is not said again.
//          Works, Stations and Station details each stand for several facts.
//   name   tells apart facts with the same label, such as the lenders under Funding
//   note   something the page does not say, such as who gave which date
import { D } from './data.js';
import { claimId, factLabel } from './factcheck.js';
import { fmtDate, hasSrc, pct, started, words } from './format.js';
import { lineFacts, sections } from './line.js';
import { WORKS, shownWorks, statusOf } from './station.js';
import { JOBS, longList } from './who.js';

const idsOf = o => (hasSrc(o) ? o.sourceIds : []);
export const fact = (label, id, ids = [], more = {}) => ({ label, ids: [...new Set(ids)], mark: factLabel(id), ...more });

function source(id) {
  const r = D.references[id], date = fmtDate(r.date);
  // A source name that already carries the date does not need it again.
  return { href: r.url, text: r.source, tip: r.claim, date: r.source.includes(date) ? '' : date, on: r.date || '', mark: factLabel(claimId.ref(id), r) };
}

const plain = f => !f.mark && !f.note && !f.name;
// Two plain facts with one label, such as Built for two parts of a line, count as one fact.
const joined = facts => facts.reduce((out, f) => {
  const same = plain(f) && out.find(o => plain(o) && o.label === f.label);
  if (same) same.ids = [...new Set([...same.ids, ...f.ids])]; else out.push({ ...f });
  return out;
}, []);
const add = (list, x) => { if (x && !list.includes(x)) list.push(x); };

// Facts with the same sources and the same ? share a row. A note keeps a fact in a row of its own.
// Each row's sources come newest first.
export function group(title, facts) {
  const byKey = new Map();
  for (const f of joined(facts.filter(Boolean))) {
    if (!f.ids.length && !f.mark) continue;
    const key = JSON.stringify([[...f.ids].sort(), f.mark, f.note, f.name && f.label]);
    if (!byKey.has(key)) byKey.set(key, { labels: [], names: [], parts: [], note: f.note, mark: f.mark, ids: f.ids });
    const row = byKey.get(key);
    add(row.labels, f.label); add(row.names, f.name); add(row.parts, f.part);
  }
  const rows = [...byKey.values()].map(({ labels, names, parts, ids, ...r }) => ({ ...r, parts,
    label: labels.includes('Name') ? 'Station details' : words(labels.map((l, i) => i ? l[0].toLowerCase() + l.slice(1) : l)),
    name: words(names),
    sources: ids.filter(id => D.references[id]).map(source).sort((a, b) => b.on.localeCompare(a.on)) }));
  // Rows with one label share it, so when one of them has a ?, each says which part it is for.
  return { title, rows: rows.map(({ parts, ...r }) => ({ ...r, name: r.name || (rows.some(o => o.label === r.label && o.mark) && rows.filter(o => o.label === r.label).length > 1 ? words(parts) : '') })) };
}

// What both the station page and the line page's station panel show.
function stationFacts(L, s) {
  const c = s.completion;
  const detail = (label, key, value, ids = s.sourceIds || []) => value && fact(label, claimId.detail(L, s, key), ids);
  return { detail, facts: [
    pct(c) != null ? fact('Built', claimId.completion(L, s), idsOf(c)) : started(s) && fact('Built', claimId.started(L, s), idsOf(s.started)),
    detail('Name', 'name', s.name), detail('City', 'city', s.city), detail('Status', 'status', statusOf(s)), detail('Structure', 'structure', s.structure),
    detail('Contractor', 'contractor', s.contractor, s.contractorIds),
    detail('Transfers', 'interchanges', (s.interchanges || []).length),
    detail('Near', 'landmarks', s.landmarks, idsOf(s.landmarks)),
  ] };
}

export const panelSources = (L, s) => group(s.name, stationFacts(L, s).facts);

// The station page also shows the works, the contract package and the note.
export function stationSources(L, s) {
  const { detail, facts } = stationFacts(L, s);
  const shown = shownWorks(s);
  const works = shown.map(k => fact(shown.length > 1 ? 'Works' : WORKS[k], claimId.component(L, s, k), s.components[k].sourceIds, { part: WORKS[k] }));
  return group(s.name, [...facts, ...works, detail('Contract package', 'packageId', s.packageId, s.contractorIds), detail('Note', 'note', s.note)]);
}

// The Who is accountable block. A job with one entry needs no name.
export function whoSources(L, title) {
  const own = Object.entries(L.who), at = pk => L.stations.filter(s => s.packageId === pk).map(s => s.name);
  const list = longList(L) && fact(JOBS.contractors, '', L.stations.filter(s => s.packageId).flatMap(s => s.contractorIds || s.sourceIds), { name: 'Companies at each station' });
  return group(title, Object.keys(JOBS).flatMap(job => {
    const rows = own.filter(([, w]) => w.job === job);
    return [job === 'contractors' && list, ...rows.map(([k, w]) => fact(JOBS[job], claimId.who(L, k), w.sourceIds, rows.length < 2 ? {}
      : { name: w.packageId ? 'Companies interested in ' + words(at(w.packageId)) : w.job === 'contractors' && w.sub && w.sub[0] === 'Stations' ? w.sub[1] : (w.before || '') + w.name }))];
  }));
}

// The line page: one group for the whole line, one for who is accountable, then one for each section.
export function lineSources(L) {
  return [
    group('Whole line', lineFacts(L).filter(f => !f.none).map(f => fact(f.label, f.id, [...idsOf(f.o), ...idsOf(f.o.counts)], { note: f.more || undefined }))),
    whoSources(L, 'Who is accountable'),
    ...sections(L).map(({ S, status, built, opens, id }) => {
      // The section's note goes under the fact it is about, with its sources and its own ?. With no such fact it has a row of its own.
      const noteIds = S.noteIds || S.sourceIds || [];
      const row = (label, factId, ids) => fact(label, factId, ids, S.noteFor === label && { note: S.note, ids: [...new Set([...ids, ...noteIds])], mark: factLabel(factId) || factLabel(id) });
      const facts = [
        status && row('Status', id, S.sourceIds || []),
        built ? row('Built', built.id, idsOf(S.completion)) : S.noteFor === 'Built' && row('Built', id, []),
        opens && row(opens.label, opens.id, idsOf(S.targetOpening)),
      ].filter(Boolean);
      return group(S.name, facts.some(f => f.note) ? facts : [...facts, S.note && row(S.noteFor, id, noteIds)]);
    }),
  ].filter(g => g.rows.length);
}
