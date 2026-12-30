// What the home page shows for each line. Every figure and date is read from the data as it is.
import { D } from './data.js';
import { CONSTRUCTION, OVERALL, asOfTxt, figureOf, hasSrc, headerPhoto, headlines, ptxt, text, twoFigures } from './format.js';
import { claimId } from './factcheck.js';
import { fact, group } from './page-sources.js';
import { photoFile } from './photos.js';

// One target date, or null when no source gives one. Once that part has opened, its note is left out.
const target = (L, key, label) => {
  const o = L[key];
  if (!text(o)) return null;
  const opened = /opened/i.test(o.label || '');
  return { label: o.label || label, date: o.date || o.text, note: opened ? '' : o.note, opened, id: claimId.lineField(L, key), ids: o.sourceIds || [] };
};

export const lines = D.lines.map(L => {
  const figures = headlines(L), photo = headerPhoto(L);
  const targets = [target(L, 'targetPartial', 'First part opens'), target(L, 'targetFull', 'Whole line opens')].filter(Boolean);
  const built = figures.map(H => ({ txt: H.txt, part: H.seg ? H.seg.name : '', when: asOfTxt(H.o), id: claimId.headline(L, H) }));
  // A line with a figure for the building work alone has a row for it, and its whole-line figure takes the name "Overall progress".
  const b = twoFigures(L) && L.construction, name = b ? OVERALL : 'Built';
  // The line's own figures, then the ones behind the dots of its strip of stations.
  const stations = L.stations.map(figureOf).filter(hasSrc).flatMap(o => o.sourceIds);
  // One row per target date, then how much is built. A built figure says which part it is for and when it was reported.
  const rows = [
    ...targets.map(t => ({ label: t.label, figs: [{ value: t.date, note: t.note }] })),
    { label: name, figs: built.length
      ? built.map(f => ({ value: f.txt, note: [f.part, f.when].filter(Boolean).join(', ') }))
      : [{ value: 'No figure reported' }] },
    b && { label: CONSTRUCTION, figs: [{ value: ptxt(b), note: asOfTxt(b) }] },
  ].filter(Boolean);
  return {
    L, rows,
    // The date the map shows: the next target still ahead.
    next: targets.find(t => !t.opened) || targets[0],
    sources: group(L.name, [...targets.map(t => fact(t.label, t.id, t.ids)),
      ...figures.map((H, i) => fact(name, built[i].id, H.o.sourceIds, { part: built[i].part })),
      b && fact(CONSTRUCTION, claimId.lineField(L, 'construction'), b.sourceIds), fact('Stations', '', stations)]),
    photo: photo && { ...photo, file: photoFile(photo.p) },
  };
});
