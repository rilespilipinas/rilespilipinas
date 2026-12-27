// Rows for the list of videos on a station page or a line page (src/components/Videos.astro):
// { href, text, tip, mark, info (short texts under the link), picture (its address) }.
import { D, pictureUrl, videoUrl } from './data.js';
import { claimId, factLabel } from './factcheck.js';
import { fmtDate, videoLength } from './format.js';

// page: the id of the station or line the row is for, since a frame is picked for one page at a time.
const row = page => v => ({
  href: videoUrl(v.id), text: v.caption.replace(/\.$/, ''), tip: v.title, mark: factLabel(claimId.video(v.id)),
  info: [D.videos.channels[v.channel].name, fmtDate(v.date), videoLength(v.seconds)],
  picture: pictureUrl(v.id, v.frames?.[page]),
});

export const stationVideos = s => (s.videos || []).map(row(s.id));

// The newest three about the whole line. A video that names a station is on that station's page.
export const lineVideos = L => D.videos.items.filter(v => v.lines.includes(L.id) && !v.stations.length).slice(0, 3).map(row(L.id));
