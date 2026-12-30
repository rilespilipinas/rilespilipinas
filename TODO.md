# To-do

Tick items off as they ship. Added 2026-12-21.

## Up next (added 2026-12-22)

- [x] **First thing, morning of 2026-12-22:** add observability (see errors, traffic and page speed on the live site)
  - Done 2026-12-22 with Cloudflare Web Analytics, which covers traffic and page speed. It does not report errors
- [ ] Then: improve the icons and the naming so the site looks more professional
  - Name picked 2026-12-27: Riles Pilipinas. Put on the site 2026-12-28, name only with the old train icon until there is a logo. Icon options are in `mockups/branding-name-and-icon.html`
  - Still to do: check that no one else uses the name before it goes live, pick the logo, then add a browser tab icon, a phone icon and a default share image
- [ ] Finalize what the difference is between "News" and "View all sources"
- [ ] Brainstorm the domain name (added 2026-12-27). Ideas so far: `rilespilipinas.org`, `rilesph.org`, `rilespinas.org`
- [ ] Transcribe the notes from the physical notebook (added 2026-12-27)
- [ ] Explore a different theme or design system for the whole UI (added 2026-12-27)

## 1. Speed

- [x] Shrink and convert station photos (WebP/AVIF, right sizes per screen)
  - Done 2026-12-22. The build makes WebP copies of every photo. The home page header photos are AVIF with a phone size
- [x] Lazy-load images below the fold
  - Done 2026-12-22. Only the first line's header photo on the home page loads at once
- [ ] Measure load time before and after, then grab other quick wins (fonts, unused CSS/JS, caching on Cloudflare)
  - Done 2026-12-22: the font and the map library come from our own site, built files are cached for a year (`public/_headers`), links are fetched ahead, and the News and Videos lists lay out only what is near the screen
  - Still to do: read the load times in Cloudflare Web Analytics, check the caching on the live site, trim unused CSS, and shrink the large photo view
  - Done 2026-12-26: the map tiles moved from the free OpenStreetMap server to CARTO Voyager

## 2. Videos

- [ ] Add video links per station
- [ ] Add a general videos section for topics not tied to one station (e.g. https://www.youtube.com/@asccomph)
- [ ] Verify every video before it goes up, using the same verdict tags as the fact check
- [ ] Decide the approved channel list (official DOTr, contractors, trusted news)
- [x] Show videos on the station page and the line page too, with thumbnails (added 2026-12-27)
  - Built 2026-12-27. The pictures are stills from inside the videos. A video with no good still shows its YouTube cover. How to pick a still is in `src/data/videos.js`

## 3. FAQ: about this site

- [x] How we verify sources
- [x] How often we update
- [x] What we track, when, and how
  - Done 2026-12-27. They are on `/faq/` under "About this site", and the header link is now "FAQ"

## 4. FAQ: how a subway gets built

- [x] How a subway project starts (studies, funding, bidding)
- [x] What a tunnel boring machine is and where they come from
- [x] How a tunnel boring machine works
- [x] The steps from 0% to 100% complete
- [ ] Add illustrations or verified videos to each answer

## 5. Line and station pages (added 2026-12-21)

- [x] Make the station strip (the row of dots on the home page, e.g. New Clark City to Calamba) scrollable. It is too long at 36 stations
  - **Decided 2026-12-21: design E6.** Flat names under the dots, a square cap at each end of the track that says "To <last station>", a buffer stop at the real end of the line, and on a phone the caps become a row under the strip. Mockup: `mockups/strip-arrows-d2e.html` (last option)
  - **The real strip changed since the mockups were drawn** (branch `implement-labels-and-dots`): dots now use the green scale, a station can be "Started, no percent reported", and segment labels can say that too. The mockup's "Over 80%, group" text is a placeholder, not real data. Build from the live strip, not from the mockup's data
  - **Text under a station, decided 2026-12-22:** no word "group"; write over and under as `>` and `<` (e.g. `>80%`); write a range with a dash as the source gives it (`65–70%`, never a rounded number no source gives)
  - **Circle look, decided 2026-12-22: option A** in `mockups/strip-dots.html` (small grey dot, green outline, solid green, a pale band for shared figures). The line page, its map and its legend use the same looks, with a pale halo for shared figures
  - Built 2026-12-22. The hover caption and the tap-twice step on phones are gone, since names now always show
- [x] Brainstorm ways to make the station strip shorter (mockups in `mockups/`: `station-strip.html`, `strip-arrows.html`, `strip-arrows-cd.html`, `strip-arrows-d2.html`, `strip-arrows-d2e.html`)
- [ ] Change what clicking a station does: show the station's photo and a map zoomed in on where it is
  - Four options (A to D) mocked up 2026-12-22 in `mockups/station-click.html`, with real NSCR data. Not decided yet
- [ ] Redesign the line page and the station page (what to change is still to be decided)
- [ ] On phones, add a three-line menu icon that opens the links to News, Videos and the other pages (added 2026-12-27)

## 6. How the lines connect (added 2026-12-28)

People want to know how these trains connect to each other and how they connect Manila.

- [ ] Add transfer info: the stations where lines cross, and which lines you can change to at each one
- [ ] Show how the lines link up across Manila as a whole

## 7. Trip planner (added 2026-12-28)

- [ ] Add an app where you pick a "from" and a "to" and it works out the trip
- [ ] Show directions step by step, e.g. "2 km to Cubao LRT 2, then transfer to MRT 3"
- [ ] Work out the shortest distance, but show the top 3 routes

## 8. What a new railway means for people (added 2026-12-28)

People want to know how a new line will affect them.

- [ ] Explain the direct and indirect effects of a new railway
- [ ] Cover both the good and the bad effects
- [ ] Split the effects into short term and long term
- [ ] Look at the history of other railway lines: what happened around them after they opened
  - Kurt's guess, not checked yet: more people and businesses, and higher rent and land prices. Needs sources before it goes on the site
- [ ] Add a history of trains, so readers see how important the infrastructure is

## 9. Who is involved and accountable (added 2026-12-29)

People want to know who answers for each line: who owns it, who pays, who builds it, and who checks the work.

- [x] Brainstorm the section with Kurt before any mockup: where it lives (per line, its own page, or both), what to call it, and how much to show
  - **Decided 2026-12-29:**
    - How far it goes: who does what, plus the dates each group publicly promised, with sources, and whether they held. No blame for single delays
    - Who is named: organisations, plus the top posts that sign off (such as the Transportation Secretary) with the current holder's name
    - Where it lives: a short block on each line page, linking to one full page for all four lines
  - Decided later on 2026-12-29: logos, the name "Who is accountable", the Fact sheet layout, and no target dates
  - Built 2026-12-29 on the four line pages and at `/who/`, from `mockups/who-is-accountable.html`
  - Mocked up 2026-12-29 in `mockups/who-is-involved.html`: four layouts (one line, columns, chain, closed row), with and without logos, four names, on the Subway and MRT-7 pages, plus the full page. Open it through the `mockups` preview server, since it loads the built site's files. Rebuild with `node mockups/who-is-involved/build.mjs`
  - Found while mocking up: Wikipedia has a logo for the eight main groups and for almost none of the builders. The PNR logo is held there as non-free
- [x] List who is involved in each line, by role: owner (DOTr, PNR, LRTA), lender (JICA, ADB), private company running the line (San Miguel, LRMC), contractors per package, consultants, approvals and money (NEDA now DEPDev, DOF, DBM, Congress), audit (COA), land and relocation (LGUs, courts)
  - Contractor names per package are already in `src/data`. The other roles are from memory, not checked. Each one needs a source before it goes on the site
- [ ] Say who answers for which kind of delay (land not cleared, slow building, late money), with sources
- [x] If logos are used: check that each logo may be used, and where the files will live
  - Checked 2026-12-29: Wikimedia Commons lists all 11 as public domain. Kurt decided they keep loading from there
- [ ] In January 2027, check again: the NSCR operator bids (due January 14) and whether the Commission on Appointments confirmed Vince Dizon

## Where the content lives

| Thing | Where | Why |
|---|---|---|
| Videos | `src/data/videos.json` | Same pattern as `news.json` and `photos.json`, so the fact check can cover it |
| FAQs | `src/data/faq.json`, shown on a new `/faq` page | Answers carry claims and sources, so they get fact-checked too |
| Illustrations | `illustrations/` beside `photos/` | Keeps them in the same image pipeline |
