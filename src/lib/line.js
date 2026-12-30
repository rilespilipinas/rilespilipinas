// What a line page needs, worked out once per build. No facts are written here.
import { D } from './data.js';
import { claimId } from './factcheck.js';
import { CONSTRUCTION, OVERALL, asOfTxt, hasSrc, idle, look, pct, photoSays, ptxt, shared, shownPhoto, started, stationTxt, text, twoFigures } from './format.js';
import { located, point, routes } from './route.js';

// The section a line's first date is about: the note gives its name, or the package all its stations are in.
function firstPart(L) {
  const n = L.targetPartial && L.targetPartial.note;
  return n && L.segments.find(S => {
    const sts = L.stations.filter(s => s.segmentId === S.id);
    return n.startsWith(S.name) || (sts.length > 0 && sts.every(s => s.packageId === n));
  });
}

// The facts at the top of the page, about the whole line.
export function lineFacts(L) {
  const out = [];
  const c = L.completion, b = L.construction, two = twoFigures(L);
  if (pct(c) != null) out.push({ label: two ? OVERALL : 'Built', val: ptxt(c), sub: asOfTxt(c), tip: text(c.counts), id: claimId.lineField(L, 'completion'), o: c });
  if (two) out.push({ label: CONSTRUCTION, val: ptxt(b), sub: asOfTxt(b), id: claimId.lineField(L, 'construction'), o: b });
  for (const [k, label] of [['targetPartial', 'First part opens'], ['targetFull', 'Whole line opens']]) {
    const t = L[k], ok = text(t);
    // A package name means nothing to a reader here, so that note is left out.
    const pkg = ok && L.stations.some(s => s.packageId === t.note);
    out.push({ label: (ok && t.label) || label, val: ok ? t.date || t.text : 'No date reported', none: !ok, sub: ok && !pkg ? t.note : '', id: ok && claimId.lineField(L, k), o: t });
  }
  const r = L.rollingStock;
  if (r && hasSrc(r)) out.push({ label: 'Trains', val: r.status, id: claimId.rollingStock(L), o: r, more: r.detail });
  // The line's note goes under one of these facts in the Sources block, by name (noteFor).
  const about = L.note && out.find(f => f.label === L.noteFor);
  if (L.note && !about) throw new Error('noteFor on ' + L.id + ' names no fact at the top of its page: ' + L.noteFor);
  if (about) about.more = L.note;
  return out;
}

const ROWS = 8, PHOTOS = 6;
const sameFigure = (a, b) => a && b && ptxt(a) === ptxt(b) && a.asOf === b.asOf;

// The line's sections in route order. A run is one station, or neighbours that share one figure.
// A long section shows its first rows, and `more` counts the stations behind the button.
export function sections(L) {
  const first = firstPart(L);
  return L.segments.map(S => {
    const runs = [];
    for (const s of L.stations.filter(x => x.segmentId === S.id)) {
      const key = shared(s) ? JSON.stringify(s.completion) : started(s) && s.started.basis === 'section' ? s.started.text : null;
      const last = runs[runs.length - 1];
      if (key && last && last.key === key) last.stations.push(s); else runs.push({ key, stations: [s] });
    }
    let n = 0, more = 0;
    for (const r of runs) {
      const s = r.stations[0];
      // The section heading already gives this figure, so the rows do not repeat it.
      const said = pct(s.completion) != null ? s.completion.basis !== 'station' && sameFigure(s.completion, S.completion) : !started(s);
      r.txt = said ? '' : stationTxt(s);
      r.late = n >= ROWS;
      if (r.late) more += r.stations.length;
      n += r.stations.length;
    }
    // A short tail is not worth a button.
    if (more < 4) { runs.forEach(r => { r.late = false; }); more = 0; }
    const opens = text(S.targetOpening);
    return { S, runs, more, id: claimId.segment(L, S),
      built: pct(S.completion) != null ? { val: ptxt(S.completion), when: asOfTxt(S.completion), id: claimId.segmentField(L, S, 'completion'), idle: idle(S) } : null,
      // Left out only when the top of the page gives the same date for the same stretch.
      opens: opens && !(S === first && opens === L.targetPartial.date) ? { label: S.targetLabel || 'Opens', val: opens, id: claimId.segmentField(L, S, 'targetOpening') } : null,
      status: S.status && S.status !== L.status ? S.status : '' };
  }).filter(x => x.runs.length);
}

// The line's photos of the new railway, newest first. Photos of the old PNR stations stay on their own station pages.
// A station still being built shows here only if its photo is from the last 12 months, so old site work is not read as today's.
export function linePhotos(L) {
  const up = D.meta.lastUpdated, since = up.replace(/^\d+/, y => y - 1);
  const open = s => L.segments.find(S => S.id === s.segmentId)?.status === 'Operational';
  // "2026" alone counts as recent if the year is still going.
  const recent = d => d >= since || d === up.slice(0, d.length);
  const all = L.stations.map(s => ({ s, p: shownPhoto(s) }))
    .filter(({ s, p }) => p && p.kind !== 'render' && p.shows !== 'old-station' && !p.notStation && (open(s) || recent(p.takenOn)))
    .sort((a, b) => a.p.takenOn < b.p.takenOn ? 1 : a.p.takenOn > b.p.takenOn ? -1 : 0);
  // A short tail is not worth a button.
  return all.map((x, i) => ({ ...x, what: photoSays(x.p), late: i >= PHOTOS && all.length - PHOTOS >= 4 }));
}

// What the map script needs: the route, and where each station is and how to draw it.
export function mapData(L) {
  return {
    paths: routes(L).map(r => r.map(point)),
    stations: L.stations.filter(located).map(s => ({ slug: s.slug, name: s.name, at: point(s), look: look(s), approx: s.coordApprox !== false })),
  };
}
