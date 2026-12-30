// NSCR data fragment. Researched 2026-12-15. Every figure carries sourceIds.
const { dotr, coa, council, NOT_CHOSEN } = require('./shared.js').who;
const WIKI = ['nscr-1', 'nscr-2'];
const P1 = 'nscr-p1', P2 = 'nscr-p2', SC = 'nscr-south';
const TM = 'Taisei / DMCI', CP02 = 'Arsocia Construction (formerly Sumitomo Mitsui Construction)', HD = 'Hyundai E&C / Dong-ah Geological';
const LFB = 'Leighton Contractors (Asia) / First Balfour';
const { ftiStarted } = require('./shared.js');

function st(id, name, city, segmentId, structure, packageId, contractor, interchanges, lat, lng, extra) {
  return Object.assign({
    id: 'nscr-' + id, name, city, segmentId, structure, packageId, contractor, interchanges,
    amenities: [], lat, lng, coordApprox: true, sourceIds: WIKI,
  }, extra || {});
}
// Valenzuela to Malolos stations: track installation is confirmed underway, no % given.
const track = { trackwork: { ongoing: true, note: 'Track installation underway on Valenzuela to Malolos', sourceIds: ['nscr-3'] } };
const grp = { range: [65, 70], basis: 'group', asOf: '2026-12-07', asOfBasis: 'reported', sourceIds: ['nscr-3', 'nscr-4'],
  note: 'Daily Tribune gives 65 to 70% for this group of stations; Philippine Star gives 70 to 90%.' };
// Started, no percent: the source names the section or the station, never a station figure.
const malolosClarkStarted = { text: 'Construction of the Malolos to Clark section is under way.', basis: 'section', asOf: '2026-05-27', asOfBasis: 'reported', sourceIds: ['nscr-14'] };
// ADB, BusinessWorld and The Philippine Star put these three stations in S-03a; Daily Tribune puts them in S-03B.
const s03 = 'The Asian Development Bank puts this station in package S-03a; Daily Tribune puts it in S-03B.';
// South Commuter: the report gives one figure per contract package, never one per station.
const pkg = value => ({ value, basis: 'package', asOf: '2026-06-30', sourceIds: ['nscr-29'] });
const near93 = { value: 93, approx: true, basis: 'station', asOf: '2026-12-07', asOfBasis: 'reported', sourceIds: ['nscr-3', 'nscr-4'],
  note: 'About 93% per Daily Tribune; Philippine Star gives a 70 to 90% range.' };

// Landmarks near a station, named as the station's own Wikipedia article names them.
const near = (refId, ...places) => ({ landmarks: { places, sourceIds: [refId] } });

module.exports = {
  refs: {
    'nscr-1': { claim: 'NSCR station list, contract packages, contractors, line structure', source: 'Wikipedia: North-South Commuter Railway', date: '2026-12-09', type: 'Reference', url: 'https://en.wikipedia.org/wiki/North%E2%80%93South_Commuter_Railway' },
    'nscr-2': { claim: 'NSCR station map positions and structure types (individual station articles)', source: 'Wikipedia: NSCR station articles (example: Balagtas)', date: '2026-12-09', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Balagtas_station' },
    'nscr-3': { claim: 'Balagtas 98%; Guiguinto and Malolos about 93%; other Valenzuela to Malolos stations 65 to 70%; seven-station average above 80%; March or April 2028 target; track installation underway', source: 'Daily Tribune', date: '2026-12-07', type: 'News article', url: 'https://tribune.net.ph/2026/12/07/seven-bulacan-rail-stations-target-2028-operations' },
    'nscr-4': { claim: 'Balagtas 98%; six other Valenzuela to Malolos stations 70 to 90%', source: 'The Philippine Star', date: '2026-12-08', type: 'News article', url: 'https://www.philstar.com/nation/2026/12/08/2575277/nscr-valenzuela-malolos-rail-stations-98-complete' },
    'nscr-5': { claim: 'Valenzuela to Malolos to be completed Q1 2028', source: 'Daily Tribune', date: '2026-11-16', type: 'News article', url: 'https://tribune.net.ph/2026/11/16/dotr-eyes-completion-of-nscr' },
    'nscr-6': { claim: 'Malanday depot and seven Valenzuela to Malolos stations "nearly 90 percent"', source: 'Context.ph', date: '2026-11-29', type: 'News article', url: 'https://context.ph/2026/11/29/fast-tracked-nscr-nears-completion-promising-25-minute-valenzuela-to-malolos-trips-by-2028/' },
    'nscr-7': { claim: 'CP06 bidding opened: 8.063 km elevated section with Solis and Tutuban stations; bids due Feb 24, 2027', source: 'Context.ph', date: '2026-11-26', type: 'News article', url: 'https://context.ph/2026/11/26/dotr-opens-bidding-for-major-metro-manila-segment-of-nscr/' },
    'nscr-8': { claim: 'Palace timeline: Dec 2027 Valenzuela to Malolos; Q4 2028 Malolos to Clark; Q4 2031 Clark to Solis and Alabang to Calamba; Q3 2033 full line', source: 'Daily Tribune', date: '2026-09-17', type: 'News article', url: 'https://tribune.net.ph/2026/09/17/palace-nscr-full-operations-delayed-by-one-year' },
    'nscr-9': { claim: 'Third trainset turned over at Malanday depot; fourth has arrived; 13 eight-car trainsets overall; seven expected by Sep 2027', source: 'JICA Philippines', date: '2026-09-25', type: 'Official report', url: 'https://www.jica.go.jp/english/overseas/philippine/information/press/2026/JICA_NSCR_ThirdTrainsetTurnover.html' },
    'nscr-10': { claim: 'Package N-04 87.34% as of Aug 2026; Clark airport underground station 73.29%', source: 'Context.ph', date: '2026-09-30', type: 'News article', url: 'https://context.ph/2026/09/30/nscr-on-track-to-partial-2027-opening/' },
    'nscr-24': { claim: 'Underground Clark Station 73.29% complete as of Sept 2026 (DOTr press release)', source: 'Philippine Daily Inquirer', date: '2026-09-30', type: 'News article', url: 'https://newsinfo.inquirer.net/2314559/nscr-clark-station-now-73-29-complete-dotr' },
    'nscr-25': { claim: 'Contract Package N-04 87.34% overall progress as of August 2026, including the underground station at Clark International Airport; Clark Station at 73.29%', source: 'The Manila Times', date: '2026-10-01', type: 'News article', url: 'https://www.manilatimes.net/2026/10/01/news/recto-dotr-inspect-phs-1st-underground-rail-station-connected-to-clark/2436693' },
    'nscr-11': { claim: 'Clark underground station 73.29% (DOTr); 51 commuter and 7 airport express trainsets planned', source: 'BusinessMirror', date: '2026-09-30', type: 'News article', url: 'https://businessmirror.com.ph/2026/09/30/clark-underground-station-of-nscr-is-73-29-done-dotr/' },
    'nscr-14': { claim: 'Malolos to Clark construction 70.06%; contractors by section; partial opening targeted October 2028', source: 'The Manila Times', date: '2026-05-27', type: 'News article', url: 'https://www.manilatimes.net/2026/05/27/regions/adb-eyes-north-south-rail-as-ph-banner-project/2351759' },
    'nscr-17': { claim: '4 of 19 South Commuter station sites cleared (EDSA, Cabuyao, Santa Rosa, Banlic depot); package S-03B details', source: 'Daily Tribune', date: '2026-03-07', type: 'News article', url: 'https://tribune.net.ph/2026/03/07/beyond-the-pnr-tracks-long-wait-for-tomorrows-railway' },
    'nscr-18': { claim: 'First girder installed under package N-04; first rail welding at Mabalacat depot', source: 'Daily Tribune', date: '2026-02-02', type: 'News article', url: 'https://tribune.net.ph/2026/02/02/nscr-extension-advances-as-girders-rise-rail-welding-begins' },
    'nscr-27': { claim: 'Arsocia Construction Co., Ltd., formerly Sumitomo Mitsui Construction Co., Ltd.', source: 'BusinessWorld', date: '2026-12-14', type: 'News article', url: 'https://bworldonline.com/corporate/2026/12/14/801046/megawide-consunji-firms-eye-another-nscr-contract/' },
    'nscr-28': { claim: 'Contract Package 02 covers elevated structures and the Balagtas, Guiguinto and Malolos stations', source: 'Manila Bulletin', date: '2019-02-16', type: 'News article', url: 'https://mb.com.ph/2019/02/16/construction-of-tutuban-malolos-railway-begins/' },
    'nscr-29': { claim: 'South Commuter progress by contract package at the end of June 2026, with the stations in each package', source: 'Asian Development Bank', date: '2026-12', type: 'Official report', url: 'https://www.adb.org/sites/default/files/project-documents/52220/52220-002-emr-1194366-en.pdf' },
    'nscr-30': { claim: 'DOTr pushed the bid submission deadline for the contract to operate and maintain the NSCR to January 2027, from May 2026, at the request of two Japanese bidders', source: 'The Philippine Star', date: '2026-11-23', type: 'News article', url: 'https://www.philstar.com/business/2026/11/23/2571918/japanese-bidders-line-philippines-longest-railway' },
    'nscr-26': { claim: 'DOTr awarded Contract Package S-03b of the South Commuter Railway to the joint venture of Leighton Contractors (Asia) Ltd. and First Balfour, Inc.', source: 'BusinessWorld', date: '2023-02-21', type: 'News article', url: 'https://bworldonline.com/economy/2023/02/21/506161/segment-of-south-commuter-railway-line-awarded-to-leighton-joint-venture/' },
    'nscr-23': { claim: 'South Commuter: 54.6 km Blumentritt to Calamba, 18 stations', source: 'Asian Development Bank', date: '', type: 'Official report', url: 'https://www.adb.org/where-we-work/philippines/south-commuter-railway-project' },
    'nscr-31': { claim: 'Transportation Secretary Vince Dizon on the Malolos to Valenzuela section of the NSCR', source: 'The Philippine Star', date: '2026-11-19', type: 'News article', url: 'https://www.philstar.com/nation/2026/11/19/2571175/nscr-valenzuela-malolos-segment-operational-2028' },
    'nscr-32': { claim: 'JICA signed loan agreements for the NSCR from Malolos to Tutuban and for the NSCR extension', source: 'JICA', date: '2023-02-10', type: 'Official report', url: 'https://www.jica.go.jp/english/news/press/2022/20230210_10e.html' },
    'nscr-33': { claim: 'ADB approved $4.3 billion in loans for the South Commuter Railway in June 2022', source: 'Asian Development Bank', date: '2022-10-06', type: 'Official report', url: 'https://www.adb.org/news/1-87-billion-civil-works-contracts-signed-adb-financed-south-commuter-railway-project' },
    'nscr-34': { claim: 'The 2027 budget approved by the bicameral committee gives P67.44 billion to the Metro Manila Subway and P123.84 billion to the NSCR as the national government\'s counterpart funding', source: 'The Manila Times', date: '2026-12-20', type: 'News article', url: 'https://www.manilatimes.net/2026/12/20/news/national/senate-secures-p19128b-for-2-major-rail-projects/2494800' },
    'nscr-35': { claim: 'J-Trec and Sumitomo signed the contract for 13 eight-car trainsets, Tutuban to Malolos', source: 'GMA News', date: '2019-07-16', type: 'News article', url: 'https://www.gmanetwork.com/news/money/companies/701173/dotr-j-trec-sumitomo-sign-pnr-tutuban-malolos-trains-contract/story/' },
    'nscr-36': { claim: 'J-Trec and Sumitomo won the contract for 38 eight-car trainsets for the Malolos to Clark and South Line sections', source: 'BusinessWorld', date: '2022-03-09', type: 'News article', url: 'https://www.bworldonline.com/economy/2022/03/09/435006/japans-j-trec-sumitomo-jv-bags-new-trainset-contract-for-govt-railways/' },
    'nscr-37': { claim: 'Hitachi Rail signed the contract for electro-mechanical systems and track works, Malolos to Solis', source: 'PortCalls', date: '2023-02-01', type: 'News article', url: 'https://portcalls.com/hitachi-rail-takes-malolos-solis-stretch-of-nscr-line/' },
    'nscr-38': { claim: 'Mitsubishi won contract package NS-01: track works, signaling, telecommunications and power supply', source: 'Context.ph', date: '2023-03-03', type: 'News article', url: 'https://context.ph/2023/03/03/manila-awards-the-p110-b-track-and-signals-contract-to-mitsubishi-corp/' },
    'nscr-39': { claim: 'Companies interested in operating the NSCR; bids moved to January 14 at the request of two Japanese bidders', source: 'BusinessWorld', date: '2026-11-22', type: 'News article', url: 'https://bworldonline.com/economy/2026/11/22/795763/bid-submission-for-nscr-om-delayed-at-bidders-request/' },
    'nscr-40': { claim: 'Nine companies expressed interest in bidding for package CP06', source: 'The Manila Times', date: '2026-12-15', type: 'News article', url: 'https://www.manilatimes.net/2026/12/15/business/corporate-news/aboitiz-8-other-firms-eyeing-north-south-railway-package-dotr/2489862' },
    'nscr-41': { claim: 'The Economy and Development Council, chaired by President Ferdinand R. Marcos Jr., approved a new timeline for the NSCR', source: 'Presidential Communications Office', date: '2026-09-17', type: 'Official report', url: 'https://bettergov.ph/news/6393' },
    'nscr-42': { claim: 'The Commission on Audit reported delays in 14 DOTr projects, including the NSCR and the Metro Manila Subway', source: 'GMA News', date: '2022-07-18', type: 'News article', url: 'https://www.gmanetwork.com/news/money/economy/838571/coa-14-dotr-projects-worth-p1-6-trillion-marred-by-delays/story/' },
    'nscr-43': { claim: 'Package NS-01 covers the electromechanical systems and track works of the NSCR Extension: the Malolos to Clark and South Line sections', source: 'Manila Bulletin', date: '2023-03-03', type: 'News article', url: 'https://mb.com.ph/2023/03/03/marcos-lauds-new-ph-japan-railway-package-vows-better-transport-system/' },
    'nscr-44': { claim: 'Companies from Japan, France and the Philippines that are interested in operating the NSCR', source: 'The Philippine Star', date: '2025-12-26', type: 'News article', url: 'https://www.philstar.com/business/2025/12/26/2496732/global-rail-giants-smc-vie-nscr-deal' },
    'nscr-45': { claim: 'The third Malolos to Clark contract, with two stations, went to Italian-Thai Development; the first contract has two stations and the second has one station', source: 'Asian Development Bank', date: '2020-10', type: 'Official report', url: 'https://www.adb.org/news/contracts-worth-1-7-billion-awarded-adb-funded-malolos-clark-railway-project' },
    'nscr-w1': { claim: 'Clark station: SM City Clark is adjacent to the station', source: 'Wikipedia: Clark station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Clark_station' },
    'nscr-w2': { claim: 'Marilao station: the new station is near SM City Marilao', source: 'Wikipedia: Marilao station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Marilao_station' },
    'nscr-w3': { claim: 'Santa Rosa station: the NSCR station will be built in Barangay Tagapo, near Manila South Road and SM City Santa Rosa', source: 'Wikipedia: Santa Rosa station (PNR)', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Santa_Rosa_station_(PNR)' },
  },
  line: {
    id: 'nscr', name: 'North-South Commuter Railway', shortName: 'NSCR',
    status: 'Under construction',
    summary: '147 km from Clark, Pampanga to Calamba, Laguna.',
    note: 'The Palace said trains will run from Valenzuela to Malolos in December 2027. The DOTr later said that work will end in the first quarter of 2028. The Daily Tribune reported a target of March or April 2028 for the first trains.', noteFor: 'First part opens',
    completion: { value: null, sourceIds: [] },
    targetPartial: { text: 'Dec 2027 to Apr 2028, Valenzuela to Malolos (sources differ)', date: 'Dec 2027 to Apr 2028', note: 'Valenzuela to Malolos (sources differ)', sourceIds: ['nscr-8', 'nscr-9', 'nscr-5', 'nscr-3'] },
    targetFull: { text: 'Jul to Sep 2033', date: 'Jul to Sep 2033', sourceIds: ['nscr-8', 'nscr-9'] },
    rollingStock: { status: '3 of 13 trainsets delivered', detail: 'A fourth train has arrived in the country.', asOf: '2026-09-25', sourceIds: ['nscr-9'] },
    who: {
      dotr,
      jica: { job: 'funding', before: 'Loan from ', name: 'Japan (JICA)', sourceIds: ['nscr-32'] },
      adb: { job: 'funding', before: 'Loan from the ', name: 'Asian Development Bank (ADB)', sourceIds: ['nscr-33'] },
      government: { job: 'funding', name: 'Philippine government', sourceIds: ['nscr-34'] },
      stationsCP06: { job: 'contractors', packageId: 'CP06', sub: ['Interested', 'Aboitiz Construction, Arsocia, DMCI, First Balfour, JFE Engineering, Megawide, Mitsubishi, Nishimatsu, Taisei'], sourceIds: ['nscr-40'] },
      trains: { job: 'contractors', name: 'Sumitomo and J-Trec', sub: ['Supplies', 'Trains'], sourceIds: ['nscr-35', 'nscr-36'] },
      systemsNorth: { job: 'contractors', name: 'Hitachi Rail', sub: ['Supplies', 'Tracks and rail systems, Malolos to Solis'], sourceIds: ['nscr-37'] },
      systemsRest: { job: 'contractors', name: 'Mitsubishi', sub: ['Supplies', 'Tracks and rail systems, Malolos to Clark and Solis to Calamba'], sourceIds: ['nscr-38', 'nscr-43', 'nscr-32'] },
      operator: { job: 'operator', name: NOT_CHOSEN, line: 'Bids are due on January 14, 2027.', sub: ['Interested', 'Tokyo Metro, JR East, RATP, Keolis, Transdev, Alstom, Mitsubishi, Sumitomo, San Miguel, First Balfour'], sourceIds: ['nscr-39', 'nscr-30', 'nscr-44'] },
      council: council('The council approved new opening dates in September 2026.', 'nscr-41'),
      coa,
    },
    segments: [
      { id: P2, name: 'Malolos to Clark', status: 'Under construction', sourceIds: ['nscr-14'],
        completion: { value: 70.06, asOf: '2026-05-27', asOfBasis: 'reported', sourceIds: ['nscr-14'] },
        targetOpening: { text: 'Oct to Dec 2028', sourceIds: ['nscr-8', 'nscr-14'] } },
      { id: P1, name: 'Tutuban to Malolos', note: 'In November 2026, Context.ph reported nearly 90% for the depot and seven stations. In December, the DOTr chief gave an average of more than 80% for the seven stations.', noteFor: 'Built', noteIds: ['nscr-6', 'nscr-3'], status: 'Under construction', sourceIds: ['nscr-6', 'nscr-28'],
        completion: { value: null, sourceIds: [] },
        targetOpening: { text: 'Valenzuela to Malolos: Dec 2027 to Apr 2028. Clark to Solis: Oct to Dec 2031', sourceIds: ['nscr-8', 'nscr-3', 'nscr-6'] } },
      { id: SC, name: 'Manila to Calamba', note: 'In the southern section, 4 of 19 station sites were cleared as of March 2026.', noteFor: 'Land', noteIds: ['nscr-17'], status: 'Under construction', sourceIds: ['nscr-17', 'nscr-28'],
        completion: { value: 21.87, basis: 'phase', asOf: '2026-06-30', sourceIds: ['nscr-29'] },
        targetOpening: { text: 'Alabang to Calamba: Oct to Dec 2031', sourceIds: ['nscr-8', 'nscr-17'] } },
    ],
    stations: [
      st('new-clark-city', 'New Clark City', 'Capas, Tarlac', P2, null, null, null, [], null, null, { status: 'Proposed', sourceIds: ['nscr-1'] }),
      st('clark-airport', 'Clark International Airport', 'Mabalacat, Pampanga', P2, 'Underground', 'N-04', 'EEI / Acciona', ['Clark International Airport'], 15.19881, 120.55656, {
        completion: { value: 73.29, basis: 'station', asOf: '2026-09', sourceIds: ['nscr-24', 'nscr-25'] },
        components: { civil: { ongoing: true, note: 'First main support girder on the Clark segment installed under package N-04 (reported Feb 2026)', sourceIds: ['nscr-18'] } },
        note: 'The whole N-04 package was 87.34% as of Aug 2026.', sourceIds: WIKI.concat(['nscr-25']) }),
      st('clark', 'Clark', 'Mabalacat, Pampanga', P2, 'Elevated', 'N-03', 'Italian-Thai Development', [], 15.1758, 120.5816, { started: malolosClarkStarted, contractorIds: ['nscr-14', 'nscr-45'], ...near('nscr-w1', 'SM City Clark') }),
      st('angeles', 'Angeles', 'Angeles City, Pampanga', P2, 'Elevated', 'N-03', 'Italian-Thai Development', [], 15.14489, 120.59097, { started: malolosClarkStarted }),
      st('san-fernando', 'San Fernando', 'San Fernando, Pampanga', P2, 'Elevated', 'N-02', 'Acciona / DL E&C', [], 15.02683, 120.68671, { started: malolosClarkStarted }),
      st('apalit', 'Apalit', 'Apalit, Pampanga', P2, 'Elevated', 'N-01', 'Megawide / Hyundai E&C / Dong-ah Geological', [], 14.9448, 120.74935, { started: malolosClarkStarted }),
      st('calumpit', 'Calumpit', 'Calumpit, Bulacan', P2, 'Elevated', 'N-01', 'Megawide / Hyundai E&C / Dong-ah Geological', [], 14.91628, 120.76593, { started: malolosClarkStarted }),
      st('malolos', 'Malolos', 'Malolos, Bulacan', P1, 'Elevated', 'CP02', CP02, [], 14.8553, 120.8133, { completion: near93, components: track, sourceIds: [...WIKI, 'nscr-27', 'nscr-28'] }),
      st('guiguinto', 'Guiguinto', 'Guiguinto, Bulacan', P1, 'Elevated', 'CP02', CP02, [], 14.82997, 120.88395, { completion: near93, components: track, sourceIds: [...WIKI, 'nscr-17', 'nscr-27', 'nscr-28'] }),
      st('balagtas', 'Balagtas', 'Balagtas, Bulacan', P1, 'Elevated', 'CP02', CP02, [], 14.82521, 120.90603, {
        completion: { value: 98, basis: 'station', asOf: '2026-12-07', asOfBasis: 'reported', sourceIds: ['nscr-3', 'nscr-4'] }, components: track, sourceIds: [...WIKI, 'nscr-27', 'nscr-28'] }),
      st('bocaue', 'Bocaue', 'Bocaue, Bulacan', P1, 'Elevated', 'CP01', TM, [], 14.80034, 120.93155, { completion: grp, components: track, contractorIds: ['nscr-27', 'nscr-28', 'nscr-32'] }),
      st('marilao', 'Marilao', 'Marilao, Bulacan', P1, 'Elevated', 'CP01', TM, [], 14.76373, 120.94968, { completion: grp, components: track, ...near('nscr-w2', 'SM City Marilao') }),
      st('meycauayan', 'Meycauayan', 'Meycauayan, Bulacan', P1, 'Elevated', 'CP01', TM, [], 14.73861, 120.96056, { completion: grp, components: track }),
      st('valenzuela', 'Valenzuela (Malanday)', 'Valenzuela', P1, 'Elevated', 'CP01', TM, [], 14.70859, 120.96028, { completion: grp, components: track, note: 'The Malanday main depot is beside this station.' }),
      st('caloocan', 'Caloocan', 'Caloocan', P1, 'Elevated', 'CP06', 'Not yet awarded (bidding)', [], 14.65694, 120.97361, { status: 'Construction pending', sourceIds: ['nscr-1', 'nscr-2', 'nscr-7'] }),
      st('solis', 'Solis', 'Manila', P1, 'Elevated', 'CP06', 'Not yet awarded (bidding)', ['LRT-1 Abad Santos'], 14.62715, 120.97558, { status: 'Construction pending', sourceIds: ['nscr-1', 'nscr-2', 'nscr-7'] }),
      st('tutuban', 'Tutuban', 'Manila', P1, null, 'CP05 or CP06 (sources differ)', 'Not yet awarded (bidding)', ['LRT-2 Tutuban (planned)'], 14.6114, 120.9732, { status: 'Construction pending', sourceIds: ['nscr-1', 'nscr-2', 'nscr-7'] }),
      st('blumentritt', 'Blumentritt', 'Manila', SC, 'Elevated', 'S-01', 'PT Adhi Karya / PT PP', ['LRT-1 Blumentritt'], 14.62259, 120.98478),
      st('espana', 'España', 'Manila', SC, 'Elevated', 'S-02', 'Acciona / DMCI', [], 14.61221, 120.99689, { completion: pkg(27.97), sourceIds: [...WIKI, 'nscr-29'] }),
      st('santa-mesa', 'Santa Mesa', 'Manila', SC, 'Elevated', 'S-02', 'Acciona / DMCI', ['LRT-2 Pureza', 'Pasig River Ferry'], 14.60076, 121.01035, { completion: pkg(27.97), sourceIds: [...WIKI, 'nscr-29'] }),
      st('paco', 'Paco', 'Manila', SC, 'Elevated', 'S-02', 'Acciona / DMCI', [], 14.57917, 120.99917, { completion: pkg(27.97), sourceIds: [...WIKI, 'nscr-29'] }),
      st('buendia', 'Buendia', 'Makati', SC, 'Elevated', 'S-03a', LFB, [], 14.55735, 121.0081, { completion: pkg(13.52), note: s03, sourceIds: [...WIKI, 'nscr-17', 'nscr-29', 'nscr-26'] }),
      st('edsa', 'EDSA', 'Makati', SC, 'At grade', 'S-03a', LFB, ['MRT-3 Magallanes'], 14.54176, 121.0165, { completion: pkg(13.52), status: 'Station site cleared (as of Mar 2026)', note: s03, sourceIds: ['nscr-1', 'nscr-2', 'nscr-17', 'nscr-29', 'nscr-26'] }),
      st('senate-deped', 'Senate-DepEd', 'Taguig', SC, 'At grade', 'S-03a', LFB, ['Metro Manila Subway'], 14.5239, 121.02614, { completion: pkg(13.52), note: 'Formerly Nichols. ' + s03, sourceIds: [...WIKI, 'nscr-17', 'nscr-29', 'nscr-26'] }),
      st('fti', 'FTI', 'Taguig', SC, null, 'S-03b', LFB, ['Metro Manila Subway'], 14.5068, 121.03536, { completion: pkg(14.93), started: ftiStarted, sourceIds: [...WIKI, 'nscr-29', 'nscr-26'] }),
      st('bicutan', 'Bicutan', 'Parañaque', SC, 'Elevated', 'S-03c', 'PT Adhi Karya / PT PP', ['Metro Manila Subway'], 14.48748, 121.04571, { completion: pkg(7.62), sourceIds: [...WIKI, 'nscr-29'] }),
      st('sucat', 'Sucat', 'Muntinlupa', SC, 'Elevated', 'S-03c', 'PT Adhi Karya / PT PP', [], 14.45214, 121.05093, { completion: pkg(7.62), sourceIds: [...WIKI, 'nscr-29'] }),
      st('alabang', 'Alabang', 'Muntinlupa', SC, 'Elevated', 'S-04', HD, [], 14.41957, 121.04768, { completion: pkg(24.55), sourceIds: [...WIKI, 'nscr-29'] }),
      st('muntinlupa', 'Muntinlupa', 'Muntinlupa', SC, 'Elevated', 'S-04', HD, [], 14.38951, 121.0475, { completion: pkg(24.55), sourceIds: [...WIKI, 'nscr-29'] }),
      st('san-pedro', 'San Pedro', 'San Pedro, Laguna', SC, 'Elevated', 'S-05', HD, [], 14.36167, 121.05528, { completion: pkg(31.49), sourceIds: [...WIKI, 'nscr-29'] }),
      st('pacita', 'Pacita', 'San Pedro, Laguna', SC, null, 'S-05', HD, [], 14.34694, 121.06361, { completion: pkg(31.49), sourceIds: [...WIKI, 'nscr-29'] }),
      st('binan', 'Biñan', 'Biñan, Laguna', SC, 'Elevated', 'S-05', HD, [], 14.3314, 121.08118, { completion: pkg(31.49), sourceIds: [...WIKI, 'nscr-29'] }),
      st('santa-rosa', 'Santa Rosa', 'Santa Rosa, Laguna', SC, 'Elevated', 'S-05', HD, [], 14.3061, 121.1098, { completion: pkg(31.49), status: 'Station site cleared (as of Mar 2026)', sourceIds: ['nscr-1', 'nscr-2', 'nscr-17', 'nscr-29'], ...near('nscr-w3', 'SM City Santa Rosa', 'Manila South Road') }),
      st('cabuyao', 'Cabuyao', 'Cabuyao', SC, 'Elevated', 'S-06', HD, [], 14.28, 121.1262, { completion: pkg(33.15), status: 'Station site cleared (as of Mar 2026)', sourceIds: ['nscr-1', 'nscr-2', 'nscr-17', 'nscr-29'] }),
      st('banlic', 'Banlic', 'Calamba, Laguna', SC, 'Elevated', 'S-06', HD, [], 14.22389, 121.14889, { completion: pkg(33.15), note: 'The Banlic depot (package S-07) is nearby; its site was cleared as of March 2026.', sourceIds: ['nscr-1', 'nscr-2', 'nscr-17', 'nscr-29'] }),
      st('calamba', 'Calamba', 'Calamba, Laguna', SC, 'Elevated', 'S-06', HD, [], 14.20695, 121.15808, { completion: pkg(33.15), sourceIds: [...WIKI, 'nscr-29'] }),
    ],
    // Route lines by station id. Tutuban is a short branch from Solis.
    alignments: [
      ['clark-airport', 'clark', 'angeles', 'san-fernando', 'apalit', 'calumpit', 'malolos', 'guiguinto', 'balagtas', 'bocaue', 'marilao', 'meycauayan', 'valenzuela', 'caloocan', 'solis', 'tutuban'].map(x => 'nscr-' + x),
      ['solis', 'blumentritt', 'espana', 'santa-mesa', 'paco', 'buendia', 'edsa', 'senate-deped', 'fti', 'bicutan', 'sucat', 'alabang', 'muntinlupa', 'san-pedro', 'pacita', 'binan', 'santa-rosa', 'cabuyao', 'banlic', 'calamba'].map(x => 'nscr-' + x),
    ],
  },
};
