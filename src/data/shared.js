// Facts that more than one line file shows.
//
// who: the groups that answer for more than one line (see who{} in index.js). Their sources are in nscr.js and mrt7.js.
const who = {
  NOT_CHOSEN: 'Not chosen yet',
  dotr: { job: 'agency', name: 'Department of Transportation (DOTr)', sub: ['Current Secretary', 'Vince Dizon'], sourceIds: ['nscr-31', 'nscr-42'] },
  coa: { job: 'audit', name: 'Commission on Audit (COA)', sourceIds: ['nscr-42'] },
  // tip: what the council approved on this line. sourceIds: the sources for that.
  council: (tip, ...sourceIds) => ({ job: 'approval', name: 'Economy and Development Council', sub: ['Current Chairperson', 'President Ferdinand R. Marcos Jr.'], tip, sourceIds: [...new Set([...sourceIds, 'mrt7-28'])] }),
};

// ftiStarted: FTI is a station on both the NSCR and the Metro Manila Subway,
// and one source (mmsp-15, in mmsp.js) reports that work on it has started.
module.exports = {
  who,
  ftiStarted: { text: 'Work on the diaphragm wall for the underground FTI station has started.', basis: 'station', asOf: '2025-10-24', asOfBasis: 'reported', sourceIds: ['mmsp-15'] },
};
