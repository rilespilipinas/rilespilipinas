// What the station page works out at build time: the facts and the small map's route.
// Its sources are in src/lib/page-sources.js, its videos in src/lib/videos.js.
import { hasSrc, pct, ptxt } from './format.js';
import { located, point, routes } from './route.js';
import { builderRows, notChosen } from './who.js';

export const WORKS = { civil: 'Civil and structural works', roofing: 'Roof or canopy', elevators: 'Elevators and escalators', platformDoors: 'Platform railings or screen doors', trackwork: 'Trackwork and signalling' };

// The works with something reported: a percent, a status or a note, with a source.
export const shownWorks = s => Object.keys(WORKS).filter(k => { const o = (s.components || {})[k]; return hasSrc(o) && (pct(o) != null || o.status || o.note); });
// Their rows. Works that share one status and one note become one row,
// which leaves the note out: it says only that all of Phase 1 is done, as the figure above it does.
function works(s) {
  const groups = new Map();
  for (const k of shownWorks(s)) {
    const o = s.components[k], status = pct(o) != null ? ptxt(o) : o.status || '';
    const key = JSON.stringify([status, o.note]);
    if (!groups.has(key)) groups.set(key, { status, note: o.note, names: [] });
    groups.get(key).names.push(WORKS[k]);
  }
  return [...groups.values()].map(g => g.names.length > 1
    ? { name: g.status, values: g.names }
    : { name: g.names[0], values: [g.status, g.note].filter(Boolean) });
}

// A status that says only that the contract is not awarded repeats the Contractor row.
export const statusOf = s => /^Contract not yet awarded/.test(s.status || '') && s.contractor ? '' : s.status;

// The rows of facts: { name, values, none }. none: nobody is chosen yet, so the row is grey. A fact with no report has no row.
export function facts(s) {
  const row = (name, values, none) => ({ name, values, none });
  return [
    statusOf(s) && row('Status', [s.status]),
    s.structure && row('Structure', [s.structure]),
    s.interchanges?.length && row('Transfer to', s.interchanges),
    s.landmarks && row('Near', s.landmarks.places),
    s.amenities?.length && row('Amenities', s.amenities),
    ...works(s),
    s.contractor && row('Contractor', builderRows(s), notChosen(s)),
    s.packageId && row('Contract package', [s.packageId]),
  ].filter(Boolean);
}

// The small map: the route from the station to the ones next to it, once per branch. Null with no map position.
export function mapPaths(L, s) {
  if (!located(s)) return null;
  return routes(L).filter(r => r.includes(s))
    .map(r => { const i = r.indexOf(s); return r.slice(Math.max(0, i - 1), i + 2).map(point); })
    .filter(pts => pts.length > 1);
}
