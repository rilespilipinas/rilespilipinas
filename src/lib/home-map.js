// The map on the home page, worked out once per build. It is a drawing, not a street map.
// The four tracked lines are drawn straight between their stations, from the stations' own coordinates.
// The lines already running, Manila Bay and Laguna de Bay are shapes read from OpenStreetMap (home-map.json).
// Every position is in the drawing's own units: the frame is H units tall.
import { lines } from './home.js';
import { lineHref } from './format.js';
import shapes from './home-map.json';

const H = 900, WIDE = 1800;
// Where each tracked line's name and box of dates sit.
// name: beside this station, to the left (-1) or the right (1). box: from this station, moved by [x, y].
const PLACE = {
  nscr: { name: ['Meycauayan', -1], box: ['Caloocan', -390, -170] },
  mmsp: { name: ['Ortigas', 1], box: ['Ortigas', 70, 10] },
  mrt7: { name: ['Batasan', 1], box: ['Batasan', 60, -110] },
  'lrt1-cavite': { name: ['Zapote', -1], box: ['PITX', -400, 40] },
};
const BOX_W = 330, BOX_H = 116;
// Where a running line's name sits: beside the point of its track nearest to [lng, lat], to the left (-1), the right (1) or above (0).
const RUNNING = { 'LRT-1': [[121.003, 14.657], 0], 'LRT-2': [[121.13, 14.625], 1], 'MRT-3': [[121.05, 14.602], -1] };

// The frame is the area the three shorter lines cover. The longest line runs on past the top and the bottom.
const placed = L => L.stations.filter(s => s.lat);
const span = L => { const lats = placed(L).map(s => s.lat); return Math.max(...lats) - Math.min(...lats); };
const all = lines.map(x => x.L);
const longest = [...all].sort((a, b) => span(b) - span(a))[0];
const inFrame = all.filter(L => L !== longest).flatMap(placed);
const PAD = 0.035;
const lat0 = Math.max(...inFrame.map(s => s.lat)) + PAD, lat1 = Math.min(...inFrame.map(s => s.lat)) - PAD;
const lng0 = Math.min(...inFrame.map(s => s.lng)) - PAD * 2.2, lng1 = Math.max(...inFrame.map(s => s.lng)) + PAD * 1.6;
const K = H / (lat0 - lat1), squeeze = Math.cos((lat0 + lat1) / 2 * Math.PI / 180);
const W = Math.round((lng1 - lng0) * squeeze * K);
const x = lng => +((lng - lng0) * squeeze * K).toFixed(1), y = lat => +((lat0 - lat) * K).toFixed(1);
// A shape is written as its first point, then the step to each next point, which is shorter than every full position.
// The steps come from positions already rounded to whole tenths, so rounding errors do not add up along the shape.
const tenths = ([lng, lat]) => [Math.round(x(lng) * 10), Math.round(y(lat) * 10)];
const open = pts => {
  const p = pts.map(tenths), steps = p.slice(1).map(([a, b], i) => (a - p[i][0]) / 10 + ' ' + (b - p[i][1]) / 10);
  return 'M' + p[0][0] / 10 + ' ' + p[0][1] / 10 + 'l' + steps.join(' ');
};
const ring = pts => open(pts) + 'Z';
const anchor = side => side > 0 ? 'start' : side < 0 ? 'end' : 'middle';

const running = Object.entries(shapes.lines).map(([name, l]) => {
  const [near, side] = RUNNING[name] || [l.paths[0][0], 1];
  const far = p => Math.hypot(p[0] - near[0], p[1] - near[1]);
  const a = l.paths.flat().reduce((m, p) => far(p) < far(m) ? p : m);
  return {
    name, d: l.paths.map(open).join(''), stops: l.stops.map(p => [x(p[0]), y(p[1])]),
    label: { x: x(a[0]) + side * 12, y: y(a[1]) + (side ? 6 : -12), anchor: anchor(side) },
  };
});

const tracked = lines.map(({ L, next }) => {
  const byId = id => L.stations.find(s => s.id === id);
  const routes = L.alignments || [L.stations.map(s => s.id)];
  const shown = placed(L).filter(s => y(s.lat) > 0 && y(s.lat) < H);
  const find = name => shown.find(s => s.name === name) || shown[0];
  const { name: [nameAt, side], box: [boxAt, dx, dy] } = PLACE[L.id] || { name: ['', 1], box: ['', 60, -60] };
  const n = find(nameAt), b = find(boxAt), bx = x(b.lng) + dx, by = y(b.lat) + dy;
  return {
    id: L.id, short: L.shortName, href: lineHref(L), next,
    d: routes.map(r => 'M' + r.map(byId).filter(s => s && s.lat).map(s => x(s.lng) + ' ' + y(s.lat)).join('L')).join(''),
    stations: shown.map(s => ({ name: s.name, x: x(s.lng), y: y(s.lat) })),
    label: { x: x(n.lng) + side * 18, y: y(n.lat) + 7, anchor: anchor(side) },
    box: { x: bx, y: by, w: BOX_W, h: BOX_H, from: [x(b.lng), y(b.lat)], to: [bx + (dx < 0 ? BOX_W : 0), by + BOX_H / 2] },
    // Where the longest line leaves the frame, a note says where it goes on to.
    ends: L !== longest ? [] : [
      { x: x(shown[0].lng) + 16, y: 26, text: 'To ' + L.stations[0].name },
      { x: x(shown.at(-1).lng) + 16, y: H - 14, text: 'To ' + L.stations.at(-1).name },
    ],
  };
});

export const map = {
  // One frame serves both screens. A laptop shows all of it. A phone's frame is taller than wide, so it shows the
  // middle: 60 units left of the lines, for the names there, and 20 right.
  view: Math.round(W / 2 - 20 - WIDE / 2) + ' 0 ' + WIDE + ' ' + H,
  tall: (W + 80) + '/' + H,
  ground: [
    { kind: 'water', d: ring(shapes.bay) }, ...shapes.islands.map(i => ({ kind: 'land', d: ring(i) })),
    { kind: 'water', d: shapes.lake.map(ring).join('') }, ...shapes.lakeIslands.map(i => ({ kind: 'land', d: ring(i) })),
  ],
  running, lines: tracked,
};
