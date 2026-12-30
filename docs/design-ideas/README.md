# Design ideas and UI reference

A library of interface ideas built for ramikronbi.com, kept so they can be reused: on this site, in Rami's apps, and in any project that uses this repository as its design reference. Nothing here is thrown away when a different option is picked; an idea that loses one round is often the right answer somewhere else.

Each idea says what it is, why it works, how it is put together, how it moves, what it does on a phone and under reduced motion, what it is built with, where its code lives, what else it could be used for, and what to watch out for.

- **House style** — the rules every idea follows
- **Kept for later** — finished designs that were not picked, with their code, ready for the next thing that needs one
- **Printed posters** (December 2026) — real things under one light, printed in nine tones with a fine spray; live, one opens each part of the home page: [code/posters](code/posters/README.md)
- **Flat posters, and shadows that turn into them** (December 2026) — both loved, neither live: [code/posters-flat-and-shadows](code/posters-flat-and-shadows/README.md)
- **First screens around a signature** (December 2026) — the seventeen on the way to the live one, his two names as land on a map: [code/first-screens/still](code/first-screens/still/README.md); before it, the cedar at the left: [tree-left](code/first-screens/tree-left)
- **Experience section, five takes** (November 2026) — v1 strips, v2 radar, v3 index, v4 passes, v5 departures; v3 is the live one, the other four are kept for other sections
- **Real equipment in 3D** (December 2026) — an engine, a quad and a field kit modelled to be filmed, what was turned down on the way, and the scripts that make them
- **Buttons, a light look, colour and cursor** (December 2026) — ten buttons on one set of markup, soft middle corners, a light look that does not blind, a softer dark and six measured colours; Olive and Kashida are live
- **The first screen, new takes** (December 2026) — his Arabic signature in the fog beside a cedar (**Tree left**, live until 30 December), Cedar, Written, Carved, Mist, Glass, Archer and Spelled; and the sentence with a picture behind each phrase (**Stroke**, live), with Focus, Line and the Marker
- **The picture people see when the site is shared** (December 2026) — the first screen without anybody in it, drawn by a script
- **The first screen, eight takes** (November 2026) — v1 drone, v2 cedars, v3 contact sheet, v4 sentence, v5 specimen; then v6 cedars open, v7 cedars matched, v8 cedars specimen, each paired with the section under it; v6 was the hero until Cedar
- **GitHub profile header, six rounds** (December 2026) — 44 still headers for the profile README: portraits, type, optics, diagrams, maps and constellations; the emblem island is live
- **Controls: a project's colour and icon** (December 2026) — twelve swatches and a searchable icon grid, opened from the thing it changes
- **A quieter tasks page** (December 2026) — Cockpit's tick, view tabs, cursor and motion: a soft-square tick that carries status and priority, plain-word tabs with a sliding underline, a quieter lock-on, and motion that moves only transform and opacity
- **Colours for an app** (December 2026) — Cockpit's colour pass: a charcoal dark and a grey-canvas light whose surfaces separate at a glance, twelve project colours at one lightness per theme, and every text colour measured on every ground
- **Cursor looks for an app** (December 2026) — Cockpit's Halo, Glide, Lock-on and the system cursor on one engine, chosen in Settings; Halo, a ring that takes the shape of what it points at, is the default
- **Decluttering patterns** — quieter pages without losing anything
- **Ways of working** — how to explore options and let Rami decide by looking
- **Earlier ideas still in the code** — a catalogue from the site's previous versions
- **Hard-won lessons** — technical traps already paid for once

---

## Kept for later

Rami, 2026-12-24: "for all the other ones, don't disregard them. Keep them in the backlog when we need a design for another thing later." So everything here is finished work that lost to something else, with its code in [`code/`](code/). Look here first when a new page, app, slide or poster needs a design, and suggest one by name.

![Written, Glass, Mist and Carved, as they were on the site](img/first-screen/kept.webp)

| Idea                                            | What it is                                                                                                                                                                | Would suit                                                                                                             | Code                                                                  |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **Written**                                     | his signature alone, signing itself once                                                                                                                                  | an intro or loading moment, the end card of a video, a CV or slide cover, a certificate                                | [`first-screens/written`](code/first-screens/written/)                |
| **Glass**                                       | his emblem in real glass, bending large letters under it                                                                                                                  | a talk's title slide, a launch page, an app's splash screen                                                            | [`first-screens/glass`](code/first-screens/glass/)                    |
| **Mist**                                        | big Latin letters standing in fog between trees, with him in front                                                                                                        | a page about one person or one product, a poster                                                                       | [`first-screens/mist`](code/first-screens/mist/)                      |
| **Carved**                                      | strokes cut into the page, lit by the mouse                                                                                                                               | an awards page, a big number, a "thank you" page                                                                       | [`first-screens/carved`](code/first-screens/carved/)                  |
| **Archer**                                      | Arabic letters with a bowstring that can be pulled and sings                                                                                                              | a game, an easter egg, a divider that plays                                                                            | [`first-screens/archer`](code/first-screens/archer/)                  |
| **Spelled**                                     | each letter of a name is a window onto something                                                                                                                          | a team page, an index of chapters, a year in review                                                                    | [`first-screens/spelled`](code/first-screens/spelled/)                |
| **Broad pen**                                   | رامي written by a script with a broad reed pen, and a heavy version of it carved                                                                                          | any other Arabic word that has to look written                                                                         | [`first-screens/broad-pen`](code/first-screens/broad-pen/)            |
| **Cedars, open**                                | the photograph alone, fading into the page beside a name                                                                                                                  | a calm opening for an article or an event                                                                              | [`first-screens/cedars-open`](code/first-screens/cedars-open/)        |
| **Cedar, middle**                               | his signature in the fog behind a cedar in the middle of the screen, live for a day                                                                                       | a poster, a talk's title slide, a page about one place                                                                 | [`first-screens/cedar-middle`](code/first-screens/cedar-middle/)      |
| **Signature in the air**                        | his signature as a path in space, which reads only from the front                                                                                                         | the opening of a video, a loading moment, a logo that should be found and not only read                                | [`first-screens/signed`](code/first-screens/signed/)                  |
| **Focus**, **Line**                             | one phrase in full ink while the rest steps back; or a hairline under each phrase                                                                                         | services, a table of contents, long sentences full of links                                                            | [`sentence/ways.css`](code/sentence/ways.css)                         |
| **Marker and pen**                              | a highlighter that marks phrases in reading order and lies down beside them                                                                                               | a tutorial, a lesson, first-use hints (too loud for the site)                                                          | [`sentence/marker`](code/sentence/marker/)                            |
| **Cell, Bird, Beak, Focus** and five more       | buttons on the same markup as the live one                                                                                                                                | a tool or an app that needs its own voice                                                                              | [`buttons/`](code/buttons/), [`button-shapes.css`](button-shapes.css) |
| **Graphite**, Sage, Cedar, Lichen, Sage on grey | five more colours at the same lightness and contrast as Olive, dark and light                                                                                             | any app that needs a colour of its own                                                                                 | [`colours/`](code/colours/)                                           |
| **Lock-on cursor**                              | brackets that frame what can be clicked, with a tag that names it                                                                                                         | a technical demo, a computer vision page                                                                               | [`cursor-lock-on/`](code/cursor-lock-on/)                             |
| **The bar**                                     | the strip at the foot of the page that switches between options on the real site                                                                                          | any time there is something to choose                                                                                  | [`try-bar/`](code/try-bar/)                                           |
| **Neat**                                        | the whole site on two tracks, in seven type sizes, on flat grounds with pictures in crisp frames: one sheet of overrides behind a switch, tried on 2026-12-25 and dropped | an app, a docs site or a client's page that should feel orderly; trying a new layout on a live site without editing it | [`neat/`](code/neat/)                                                 |

Older ones are further down, each with its picture: the experience section (strips, radar, passes, departures board), the eight November first screens, the 44 profile headers and Cockpit's cursors.

**To bring one back:** copy its folder into `src/components/vneo/`, fix the imports at the top (`../arrive`, `../go` and `../emblem` are still there; `HeroCopy` was `Pick<typeof vneo.hero, 'first' | 'last' | 'sub' | 'go'>`), and put anything from its `img/` in `public/images/vneo/`. Two borrow from the live site: Carved lights `signature-strokes.ts` (called `rami.ts` then), and Mist shares its far trees, its fog and its wide picture with [`cedar-middle/img`](code/first-screens/cedar-middle/img/). Nothing in `code/` is built into the site.

---

## House style

These hold for every idea below. Change the paradigm, the layout and the interaction freely; keep these.

**Identity.** Olive on a warm near-black (or on a warm light grey), carried by chromatic aberration, Rami's favourite natural phenomenon. Since 2026-12-23 the fringe goes with the colour (his ask): it is olive taken apart, leaf green on one side of it and amber on the other, not green and magenta. The aberration is the signature: headings fringe through the page lens, things come into focus out of the fringe, a fast pointer disperses into the two colours.

| Token                             | Value                                                                       | Use                                                      |
| --------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------- |
| `--bg`                            | `#191914` / `#e0e0d7`                                                       | page, dark / light                                       |
| `--surface`, `--raised`, `--sunk` | `#22221e`, `#2e2e29`, `#12120e` / `#eaebe1`, `#f3f4ea`, `#d4d4cb`           | cards, raised controls, wells                            |
| `--ink`, `--ink2`, `--ink3`       | `#f0f0ec` at 100 / 74 / 54 %, `#20201b` at 100 / 80 / 68 %                  | text, secondary, tertiary                                |
| `--hair`, `--hair2`               | ink at 13 / 25 %, 16 / 30 %                                                 | rules and outlines                                       |
| `--sage`, `--sage2`, `--sage-ink` | `#cbcf97`, `#dee3b5`, `#16170f` / `#54571d`, `#3e410c`, `#f3f4ea`           | the accent (it kept its old name), its hover, text on it |
| `--fr-g`, `--fr-m`                | `148, 226, 130` and `243, 174, 95` / `79, 140, 55` and `191, 113, 24` (rgb) | the fringe: leaf green and amber                         |

All of it comes from one hue in OKLCH (112; fringe at 140 and 68), in `src/components/vneo/theme.css`. Before olive the site was sage (`#b7d3a8` on `#0b0d0c`, fringe `166, 230, 143` and `224, 143, 208`), which Rami's apps still use.

**Type.** Bricolage Grotesque for display and interface (it has an optical-size axis: big type tightens), Newsreader italic for annotations only (a pencil note, a caption), Spline Sans Mono for data (dates, callsigns, readouts). A section title picks out its one human word with the accent colour alone, upright and in the title's own face (Rami, 2026-12-27: no italics in titles): "Selected _projects_.", "Flight _log_."

**Tempo.** 96 BPM: one beat is 0.625 s, one bar 2.5 s (`src/components/v7/tempo.ts`). Calm, under 128 BPM. Motion is a focus pull: out of blur and fringe, into a sharp image (`focusIn`). One orchestrated moment when a section first comes into view, then only motion that answers the visitor (opening, selecting, dragging). No pinned or sticky scroll sections: Rami dislikes being held by the page. The site is a normal scrolling page; play and spectacle live inside it, never instead of it.

**Reading.** Built for a skimming, non-technical visitor who must see within seconds who Rami is, where he works now and what he has done. Importance first, detail one click away. First person, plain and specific, sentence case. Only real facts: no invented dates, numbers, quotes or claims. No audit language on rendered pages ("verified", "evidence", "registry", "source of truth").

**Floor.** Keyboard reachable with visible focus; screen-reader labels for anything graphic (graphics that repeat text can be `aria-hidden`); `prefers-reduced-motion` gets the finished state; perfect at 390 px and 1440 px with no horizontal page overflow; touch gets its own behaviour (no hover-only information).

**Shared parts to reuse**, all in `src/components/vneo/` unless noted:

- `slate.tsx` — the section opener: "SC 03 Experience", a rule that draws across, the title rising word by word.
- `cursor.tsx` — the lock-on cursor: brackets frame anything actionable and a tag names the action; set `data-lock="Flip"` on an element to name it yourself.
- `lens.tsx` — the page as one lens: display type and images fringe by distance from the pointer; opt in with `data-lens`.
- `src/components/v7/tempo.ts` — `B` (one beat), `focusIn`, `focusOut`, and the `fx` class that fringes text through `--ca`.
- `src/components/v7/optic.tsx` — real chromatic aberration for photographs, without SVG filters.

**Apps are plainer.** In a tool someone uses daily, being easy to understand beats the site's flourishes: plain section names, few controls, a search box and one or two dropdowns per list. The identity (mark, fringe, lens on headings, pill buttons, serif empty states, lock-on cursor) goes on top of a simple layout. Reference: `~/repos/research-leads-dashboard`. The tick, view tabs, cursor and motion rules for an app are under _A quieter tasks page_. Grounds, project colours and contrast for an app are under _Colours for an app_: no near-black, cards lighter than the page in both themes.

---

## Experience section, five takes

Built 2026-11-20 for the home page's experience section, from one data set: every role as a record with a callsign, organization, role, dates, a one-line note, more detail, collaborators, and the projects and writing it led to (`src/content/vneo/experience.ts`, resolved in `experience-board.ts`). The same data drives all five, so they can be swapped and combined.

The home page renders v3 (`src/app/(site)/page.tsx`). The other four stay in the code, unused, with the same props; to see one, render it in v3's place in development. The development switch that compared them in place (`?exp=` and a corner toolbar) was removed when v3 shipped; the pattern is under _Ways of working_.

**Where they stand (2026-11-27).** Rami picked **v3 (index)** for the experience section, after a shortlist of v2 and v3. **v1, v2, v4 and v5** are in the backlog: not for experience, but kept, code and all, for another section where they fit better (each says where under _Status_).

All five share three rules worth keeping for any "experience" or "timeline" section:

1. **Where I work now comes first and largest**, readable without any interaction.
2. **Community work is not experience.** Mentoring, organizing and talks get one quiet line pointing to the community section (roles marked `side: true`).
3. **Nothing is deleted.** A role taken off the board keeps its record (`keep: false`).

### v1 · Flight strips

![v1, flight strips and contrail timeline](img/experience-v1-strips.webp)

**The idea.** An air-traffic controller's strip board. Every role is a paper flight strip ruled into fields: a callsign block, the organization and role, the dates, the kind of work. Above the board, a timeline draws every role as a contrail, faint where it took off and bright at its nose; the roles still flying run into a "Now" line and blink there like transponders.

**Why it works.** It reads like a table (fast to skim) but has the texture of a real object from Rami's world (aviation, runway safety). The contrail chart makes concurrency visible: three jobs at once is obvious at a glance.

**Anatomy.** Contrail chart (callsign column + track; dashed when a start date is unknown; a dot for a one-day event) → "Where I work now": big strips with the callsign running vertically up the edge, the organization as the headline, the note set in the serif like a pencil mark → "Before, and alongside": compact strips that open → one community line.

**Motion and interaction.** On first sight the contrails draw in, in take-off order. Pointing at a contrail lights its strip and the readout line, and pointing at a strip lights its contrail. Clicking a contrail opens and scrolls to its strip. Strips open with a short reveal.

**Phone.** The chart compresses (smaller rows, every other year label); strips become callsign + role + dates, the kind column drops.

**Built with.** React, CSS grid, CSS transitions; no library.

**Code.** `src/components/vneo/experience.tsx`, `experience.css`.

**Reuse it for.** Any record with dates and states: a project log, a release history, a reading list ("reading / finished"), job applications in a tracker, maintenance logs, a lab's experiment register.

**Watch out.** Callsigns must be meaningful three-letter codes or they read as noise. Keep the strips' field widths fixed so columns align across rows.

**Status.** Backlog, kept for another section. Likely homes on this site: a project page's own build log (milestones as strips, the contrail as the project's timeline), or a release and changelog page for the site and its tools.

<img src="img/experience-v1-strips-phone.webp" alt="v1 on a phone" width="260">

### v2 · Radar scope

![v2, radar scope](img/experience-v2-radar.webp)

**The idea.** A ground-station radar. Now is the centre; each ring is a year back. Every role is a track on its own bearing, running from the year it started toward the year it ended, grouped into sectors by kind of work. A sweep turns once every five seconds and leaves a fading phosphor glow on each track it passes.

**Why it works.** Time becomes distance from the present, so what is current sits literally at the centre. It is the boldest of the five and unmistakably aviation, yet the list beside it keeps it readable.

**Anatomy.** The scope (rings labelled by year, sector arcs with curved labels, tracks with blips, faint diamonds outside the outer ring for community work) beside an "In range now" list of the current roles in big type, and a readout card for whichever role is selected.

**Motion and interaction.** On first sight the rings draw in and the sweep's first turn reveals the roles one by one. Hover, focus or tap a track or label to update the readout and dim the others; the list and the scope stay in sync. Rings are spaced to give recent years more room.

**Phone.** The scope fills the width with callsign-only labels; the list and card stack under it; tapping a role scrolls the card into view.

**Built with.** SVG and GSAP.

**Code.** `src/components/vneo/experience-v2.tsx`, `experience-v2.css`.

**Reuse it for.** Anything ranked by recency or distance: skills by when last used, a tech radar (adopt / trial / hold), sensors or devices in range, nearby events, a dashboard's "what changed recently".

**Watch out.** Old years crowd the outer rings; label sparingly. Don't encode anything on the angle that isn't real (sectors are categories, not values).

**Status.** Backlog, kept for another section; it lost to v3 because experience has to be read and the scope has to be decoded. Likely home: a skills and tools radar (adopt, trial, hold), a format people already know how to read.

<img src="img/experience-v2-radar-phone.webp" alt="v2 on a phone" width="260">

### v3 · Type-led index

![v3, type-led index](img/experience-v3-index.webp)

**The idea.** Editorial: typography is the design. The places Rami works now are set huge (about 13.5vw), each with a magazine caption: dates, place, role, the note in the serif, a link. Everything earlier is a quiet contents page on the same two columns. No cards, no boxes: whitespace, hairlines and type scale.

**Why it works.** Nothing says "this is where I work" faster than the name at poster size. It is calm, confident and fast to load, and it puts the employer's name (which carries weight) in front.

**Anatomy.** Big names with captions → hairline-ruled index rows (organization, role, kind, dates, a plus) → one community line.

**Motion and interaction.** Each big name comes into focus letter by letter (GSAP SplitText) and its fringe converges after the blur clears; pointing at one blurs the other two. Pointing at an index row floats a preview by the cursor (`gsap.quickTo`) that fringes when moved fast: the project's picture if it has one, otherwise its note. Rows open inline.

![v3, the floating preview](img/experience-v3-index-preview.webp)

**Phone.** Names scale to about 23vw; no floating preview (touch), the opened row shows the thumbnail inline.

**Built with.** GSAP (SplitText, quickTo) and CSS.

**Code.** `src/components/vneo/experience-v3.tsx`, `experience-v3.css`.

**Reuse it for.** Clients and partners, publications, talks, a "selected work" list where names carry the weight, a portfolio index with hover previews.

**Watch out.** Long names break the scale (keep display names short, put long official names in the caption). Hover previews need a touch fallback.

**Status.** The live experience section since 2026-11-27. For now INJAZ and NASA Space Apps are full entries in its index rather than the community line, until Rami decides what stays.

<img src="img/experience-v3-index-phone.webp" alt="v3 on a phone" width="260">

### v4 · Access passes

![v4, access passes on a rail](img/experience-v4-passes.webp)

**The idea.** Each role is a staff access pass hanging from a lanyard on a rail, simulated with real physics. The callsign sits inside the site's ID-lock brackets where a photo would be; current roles hang first, larger, with a "Now" stripe. Click a pass to turn it over and read its back.

**Why it works.** It is tactile and memorable, the one people will play with, and the metaphor is exact: a pass is literally what you get when you work somewhere.

**Anatomy.** Two rails ("Where I work now", "Before, and alongside"); passes with kind, organization, callsign frame, role, dates; the back carries the note, detail, collaborators, project thumbnails and links. Community roles are tilted stickers linking to the community section.

**Motion and interaction.** On first sight the passes drop one by one, catch on slack lanyards and sway about once a bar. Brushing nudges a pass, grabbing swings it, and a drag never flips it. Passes don't collide, so dragging stays calm. Click, tap or Enter flips it with a 3D turn; on wide screens the turned pass comes toward you, larger, to be read. Escape turns it back. The simulation pauses off screen and re-hangs on resize.

![v4, a pass turned over](img/experience-v4-passes-flip.webp)

**Phone and reduced motion.** No physics: scroll-snap rows plus a chip index so all three current employers show at once.

**Built with.** matter-js (rope constraints, bodies mapped onto DOM transforms so text stays crisp) and GSAP for the flip.

**Code.** `src/components/vneo/experience-v4.tsx`, `experience-v4.css`.

**Reuse it for.** Team members, certifications and memberships, event badges, conference talks, access levels in an app, anything that is "a card you'd hold".

**Watch out.** Clean up the engine, runner and listeners on unmount; pause off screen. Separate drag from click with a movement threshold. Physics on phones is rarely worth it.

**Status.** Backlog, kept for another section. Likely homes on this site: the community section or the About page's talks and awards, where a pass or a badge is literally what you get at a hackathon, a conference or a competition (Space Apps, DevFest, INJAZ, WRO).

<img src="img/experience-v4-passes-phone.webp" alt="v4 on a phone" width="260">

### v5 · Departures board

![v5, split-flap departures board](img/experience-v5-departures.webp)

**The idea.** A terminal's split-flap departures board. Time (start year), flight (callsign), destination (organization), role and status. Current roles read "AIRBORNE" in lit Sage; past ones "LANDED 2026". The section title becomes "_Departures._"

**Why it works.** Instantly recognisable, mechanical and satisfying, and still a table underneath, so it reads fast. The status column does the job of "where I work now" in one word.

**Anatomy.** A "Where I work now" panel of big tiles on top, the rest of the board under it, a hint line, a gate panel for the selected row, and community roles as tiny static tiles in one line.

**Motion and interaction.** On first sight every tile flips through characters and settles, one row every half beat. Each tile is a real two-half flap animated in 3D, not a text scramble. Hovering lights a row; click or Enter re-flips it and opens the gate panel (under the board on desktop, under the row on narrow screens). Escape closes it; arrow keys move between rows.

**Phone.** Fewer columns (flight, destination, status), with the role and dates under each row in normal type.

**Built with.** React, CSS 3D transforms, GSAP for the flip timing.

**Code.** `src/components/vneo/experience-v5.tsx`, `experience-v5.css`.

**Reuse it for.** Schedules and agendas (talks, workshops, a conference day), release trains, build or deploy status boards, "now playing" lists, any status-at-a-glance list.

**Watch out.** Fixed tile counts force abbreviations (here "RHU", "CO-FOUNDER & OPS LEAD"); the full text must live in the accessible label and the detail panel. Keep the tile count reasonable for performance.

**Status.** Backlog, kept for another section. Likely homes on this site: talks and workshops as a schedule (upcoming ones boarding, past ones landed), or the projects' status at a glance (shipped, in progress, retired).

<img src="img/experience-v5-departures-phone.webp" alt="v5 on a phone" width="260">

---

## Experience first: chapters with real pictures (2026-12-19)

Rami's experience had outgrown a junior's layout (a short list of employers, then a big grid of projects). The home page now runs **Where I work → In the community → Things I build**, with the space moved from the projects to the other two. Code: `src/components/vneo/experience-work.tsx` (+ `.css`), `work/gallery.tsx`, `work/lens.tsx`, `work/scenes.css`, `community.tsx` (+ `community.css`).

**A chapter per current job.** A strip at the top names all three at a glance and jumps to each (house rule 1 still holds: readable without interaction). Each chapter: the name large, coming into focus letter by letter once; dates, role, a serif lede in his words, short mono tags for what the work is, _Work from here_ cards (a project page or just a line), and a gallery beside it, alternating sides down the page. The older roles stay v3's index, split into _Co-founded_ and _Before_.

**The gallery.** One large frame at a time (16:10, 4:3 on a phone) with a caption and credit, and a filmstrip in the Sage duotone, the shown frame in colour. Each picture comes into focus through v7's Optic (a real green/magenta split of its channels), then drifts slowly closer while shown. It steps on by itself every three bars while on screen, the active thumb's bar filling; hovering or focusing holds it, and picking a frame, an arrow, a key or a swipe hands it to the visitor for good. A frame can be custom: CNRS-L's first frame is the **lens**, a real 50 cm satellite picture in duotone with a fringed lens that shows the same ground through his model, sharp and in colour, over a survey grid and a true 10 m scale bar. Pictures go in as `review` until confirmed (dev only, tagged "review").

**Rejected: drawn scenes.** The first take gave each job an animated illustration (a runway under a scanning camera for Oreyeon, a napkin sketch growing into a product with founder and engineer cursors for Chronos). Rami: real photographs reflect his work; no drawn or generated imagery in this section. The drawings were deleted, not benched.

**Rules from this round.** Never say what tools or hardware Oreyeon uses (no board, model or sensor names) anywhere on the site; Oreyeon appears only at the level it publishes. Community figures only repeat facts the entries already state, and never pair facts the sources don't pair (which INJAZ team won which award is not stated, so it isn't said).

### Round two: one job at a time (2026-12-19, same day)

Rami on the chapters: "too cluttered… too much text… it needs to be flowy, the person going through it needs to feel like he's navigating", and not with big animations. The chapters were 4 screens of words beside pictures. Two takes replace them, each about 2 screens on a laptop and a phone, compared in place in development (`?xp=tabs|reel|chapters`, corner switch in `experience-variants.tsx`; production imports only the switcher):

- **Switcher** (`experience-tabs.tsx`): the three jobs as large tabs over one stage, a sage underline that slides to the open one, the job's gallery on two thirds and one serif line, three tags and its work as small links on the narrow third, "Next: CNRS-L →" to walk on. The longer story waits behind "More about my work here". Arrow keys, Home and End move between tabs.
- **Reel** (`experience-reel.tsx`): each job a large picture card with its name over the picture, the open one in the middle and in colour, the others waiting at the sides in duotone; arrows, numbered pills, keys or a swipe move along; one line and tags under it; "See the work" opens every picture in a theater.

**Logos as names.** Each organization's own wordmark replaces its typed name (`OrgMark` in `experience-shared.tsx`): the file is a CSS mask over the text colour, so the three brands take the page's palette (grey at rest, white when open, white over a picture) instead of three brand colours fighting. A size factor per logo balances them optically (CNRS-L's emblem carries small text, so it runs larger). Good for any "worked with" row.

**Turntables.** A 32-angle render becomes a frame you turn (`work/turntable.tsx`): a mouse turns it by moving across, a finger drags, and left alone it turns slowly while shown. Frames load the first time it is shown and swap on one `<img>`.

**Content rules from this round.** Chronos pictures are the renders from chronosleb.com, always the newest (its `development` branch held the new chassis rover before `main` did; the Ishara glove replaced the old glove). The school programme (Pre-University) is community work: it sits in Community, not in the Chronos job, which keeps what builds his name.

### Round three: three statements (2026-12-19, live default)

Rami on round two: liked the decluttering, wanted more of it; disliked switching by hand (the chapters were better because they walk you through all of them) and the reel; wanted "a bold statement in each that shows what I do… without a lot of words", the company name kept as text with the logo elsewhere, and "the more that can speak louder, the better".

**Statements** (`experience-statements.tsx`, the default; Switcher, Reel and Chapters stay dev-only in the corner switch): the three jobs read in turn by scrolling, about 2.7 screens. Each is the number and name small, the role and year in grey, one large statement of the impact with its human word in the sage serif ("Safer _runways_, in real time." / "Building for the Lebanese _government_." / "Ideas into _products_, made in Lebanon."), one short line, the logo apart as a quiet mark that opens the organization's site, and one large picture beside it, changing sides each time. No tags, captions, filmstrips or links lists. Each statement rises out of a mask once as it comes into view and its picture comes into focus. The roles before are one line. About 25 words a job.

Pictures: Oreyeon's patrol truck under a taking-off airliner; CNRS-L's lens over Beirut (a quiet lens: no grid, scale bar or picker); Chronos's Ishara glove turning. Content rule from this round: CNRS-L is described by its impact (projects for the Lebanese government, its infrastructure, used across the Arab region), not by a named project.

### Round four: big names, four jobs (2026-12-19)

Rami kept the statements and asked for the names big again ("how big they were before"), his job title big too, logos more visible and apart from the name, something more impressive for CNRS-L, INJAZ as a main job, and the other takes gone. The Switcher, Reel and Chapters were deleted (not benched); the older-roles line went too.

Each job now: a thin top line with "01 / 04" left and the logo right (a mask in ink at 88%, sage on hover, linking to the site); the name huge across the width (`clamp(2.6rem, 12vw, 13rem)`, letter-by-letter focus pull); the job title large (`clamp(1.35rem, 2.6vw, 2.6rem)`) with the year in mono sage; then the statement and its line beside a 3:2 picture, alternating sides. Four jobs, about 4.5 screens on a laptop and 3.6 on a phone.

CNRS-L's picture takes turns between three heroes in a bare gallery (a small label on the picture and thin segments): a national forecast draped on Lebanon's terrain that tilts with the pointer (`work/tilt.tsx`), the lens over Beirut, and the daily dashboard. Its statement stays about the government; the forecast is one of the things shown, not the brand. The Chronos turntable now draws decoded frames on a canvas: swapping an `<img>` source flashed blank whenever a frame wasn't decoded yet, which made the rover glitch now and then.

### Round five: logos beside the names, Lebanon in 3D (2026-12-19)

Rami: right direction; too much free space once the names grew, logos looked like they belonged to the block above, the CNRS-L forecast render "looks a bit cheap" (a flat screenshot tilting), and a better title for his Chronos role.

- **Logo beside the name.** The thin top line went. The head is a grid: the number on top, then the name with the logo in the room the name leaves (right-aligned, spanning the name and title rows), the title under the name. On a tablet or phone the logo moves up beside the number. Logos sized by a factor each so they sit level (CNRS-L's emblem carries text, so it runs larger; INJAZ's long name leaves less room).
- **Lebanon in 3D, turned by the visitor.** His fire-forecast dashboard has a real WebGL relief view; it was captured headless from 32 angles (32.7 px of drag each at 0.006 rad/px is one full turn), its flat background keyed out to transparency, cropped to the turn, and played as a turntable (`work/turntable.tsx`, canvas). It replaced the tilted screenshot (`tilt.tsx` deleted). CNRS-L's cycle is now just two frames: the 3D forecast and the lens over Beirut.
- **Chronos title:** "Founding Engineer, Programs & Incubation" (he runs the programmes, incubates projects, coordinates, and leads the technical work; Chronos lists him in its founding team).

### Round six: pictures first (2026-12-22, picked)

![Before and after](img/pictures-first/before-after.jpg)

The statements stayed; their boxes went. Every job is a scene as wide as the screen, and each of the four is composed differently, so going down the page feels like walking from place to place instead of reading rows.

- **Photo scene** (Oreyeon): the photograph runs off the right edge and fades into the page under the words, with two crossed masks (`--fade-x`, `--fade-y`, `mask-composite: intersect`).
- **Object scene** (CNRS-L, Chronos): an object stands on the page itself, on a faint sage glow, no plate behind it.
- **Trio** (INJAZ): the award and the two teams side by side, each with its caption.
- **An aside**: a second piece from the same job, small in the scene's corner, opening its project.

The same idea carries the community (the Space Apps hall from the left edge, its figures beside it, then a talk and three plain lines) and the awards (the place each one took set large, every line opening the work that won it, the trophy photo fading out under them).

Under 1021 px a scene stacks: name, picture edge to edge, then the words. Code: `places.tsx`, `rooms.tsx`, `awards.tsx`. **Watch out for:** small sage type over a photograph is unreadable, so a date goes on its own line under the role.

## Real equipment in 3D (2026-12-25)

Rami, on seeing the quad: "i think you are amazing at 3d design … can we do this for all such animations". Then, about the spinning map of Lebanon in the CNRS-L scene: "I don't like it at all." What he likes is a real thing in its real materials, on a plain backdrop, doing what it really does. What he turned down was everything that only stands for something.

![Field case, Laid out and Cedar](img/3d/cnrs-three.webp)

- **The quad losing a propeller** (on its project page): a flight from his own simulator, flown by a model of his 5-inch quad. The one part that matters is the only orange thing in the frame.
- **The engine, cut open** (for the engine simulator): steel, aluminium and the cut faces painted red, the way a workshop paints a cutaway. Pistons, rods, valves and the burn follow the simulator degree by degree, and the film is one 720° cycle, so it loops.
- **The bench rig** (for the drone-control bootcamp): the course's own part files on a plywood stand, moved by its own simulator and controller in real time. Rendered on a clear ground and laid over the backdrop, so the shadow is real and the picture can stand on any colour.
- **The star tracker** (on its project page): his own CAD at night, the board opening while the stars turn by exactly as much about the same hinge. The motion only goes one way, so the end is dissolved into the start.
- **For CNRS-L:** the range of the work laid out as one neat set, a drone, a dish, a camera, a station, a computer, probes and a board. Picked: **Branch, flag**, with a cedar branch, its cone and the flag as a stitched patch, because the work is Lebanon's and the plain set could be anyone's.

![Branch and flag, Wired, Board, and Laid out](img/3d/cnrs-lebanese.webp)

Kept for later, pictures in [`code/3d/cnrs/img`](code/3d/cnrs/img/): **Wired** (everything plugged into a circuit board cut as the flag's cedar; for a page about integration, or a cover), **Board** (that board lying beside the equipment), **Laid out** (the plain set), **Field case** (packed in foam) and **Cedar** (the tree, the flag and a weather station on a hill).

![Turned down: the toy kit in a tray, on a shelf and on blocks; the cedar in wood, stone and bronze](img/3d/cnrs-turned-down.webp)

Turned down for CNRS-L, and why it is worth knowing: the **spinning relief map** (says "Lebanon", not what he does there), a **toy kit** in two colours (reads as an app's illustration, not as equipment), and a **cedar in wood, stone or bronze** ("looks like a gift, not something for my website"). The tray and the shelf are good layouts for an app's empty page; the carved cedar would suit an award or an invitation.

**How:** one script per picture, on a shared studio of materials and light: [`code/3d`](code/3d/). **Also suits:** any project whose hardware was never photographed well, or whose result is a number that moves something. **Watch out for:** show a still on the page before rendering a film; one accent colour per frame, on the part that matters; read motion from the project's own data instead of animating by eye; a cedar of Lebanon is flat on top, with level branches and a thick trunk, or it reads as a Christmas tree; fade a cut-out's shadow inside the picture file, not with a mask on the page; put flames and lamps under a filmic tone curve and look at them, since bright orange over polished metal goes pink; leave a tenth of the frame free above the tallest part.

## Project cards: one line, never cut (2026-12-22, picked)

A card is a picture, a name and a line written to be read whole at any width; clamping is not allowed, so the copy does the work. A project with no honest picture shows the fact itself, set large ("3 fixes, merged by the maintainers"), never its title again. Pictures rest in a bright sage duotone and return to their own colours when pointed at, focused, or crossing the middle of a phone's screen; one lead card is in colour and moving from the start. On a phone the cards become rows, picture beside words: no carousel, so nothing is hidden. Code: `build-card.tsx`, `builds.tsx`, `project-list.tsx`, copy in `src/content/vneo/builds.ts`. **Also good for:** any list of things with uneven pictures.

## Buttons, a light look, colour and cursor (2026-12-22, picked: Olive, and later Kashida)

![The live site beside the new one, dark and light, on a desktop and a phone, and the six buttons](img/controls-light/before-after.webp)

Rami no longer likes the round pills, the lock-on cursor, the near-black page, or the fringe at full strength. He tried everything below on the real page and picked **Cell**, 12 px corners, the arrow cursor, the lighter fringe (35 %), the softer dark and the 88 % light look. The colour came down to **Olive** and **Graphite**, and he picked Olive on 2026-12-23; Kashida took Cell's place the same day. The others are in [`code/buttons`](code/buttons/) and [`code/colours`](code/colours/).

**Corners.** Pills are too round and 3 px is too square ("nahh too square"). 12 px on a 46 px button is the middle, and every card and picture is drawn at 60 % of its old rounding. Two tokens in `theme.css` carry it: `--go-r` and `--round`.

**Six buttons on one set of markup** (`go.tsx`, `go.css`; the five he passed on are in [button-shapes.css](button-shapes.css)):

- **Cell** (picked): the arrow sits in a tile of its own, which opens across the button on hover. On a phone a long label takes a second line, and the tile grows with it.
- **Soft**: a quiet filled tile and a plain arrow.
- **Leaf**: two open corners, two closed.
- **Tint**: glass that fills when pointed at.
- **Key**: a slight edge underneath, pressed in on click.
- **Line**: words and an underline.

The words say what happens next ("See my work", "Visit Chronos"), never the name of a section.

**A light look that is not blinding** (`theme.css`): a sage grey page at 88 % lightness, cards a step lighter, wells a step darker, nothing white. Sage turns deep (`#3f5c33`) so it still reads as text. Footage and drawn scenes keep their dark plate. The photo on the first screen fades into whichever page is on. The switch is in the bar and is remembered.

**A softer dark**: `#161a17` with cards at `#1e2420`, so edges show.

**Six colours worked out in OKLCH** (worked out in [`palettes.ts`](code/colours/palettes.ts)): Sage, Sage on grey, Cedar, Olive, Lichen, Graphite. Each has the same lightness and contrast, so only the colour changes.

![The same section in the six colours, dark and light](img/controls-light/six-colours.webp)

**First screen**: a name, one line, one button, a photograph. Everything else it used to say is said again further down.

**Watch out for:** a tone that passes on the dark page can fail on the light one, so check contrast in both looks and in every colour.

## The first screen, seven new takes (2026-12-22 to 24, Cedar picked)

Rami: "By home page, I just meant the landing page itself. All other sections stay the same." Each take is one idea with three things to read: his name, what he does, one button. After seeing them Rami kept Mist and Glass (2026-12-23), then asked for his signature very large, and picked **Cedar** (2026-12-24), then the same cedar moved to the left edge (**Tree left**, 2026-12-25, live: `src/components/vneo/hero.tsx`, `hero.css` and `signature.tsx`); everyone else's is in [`code/first-screens`](code/first-screens/).

![Cedar on the site: dark, light, and on a phone](img/first-screen/cedar.webp)

![The four takes, dark in Olive and light in Graphite](img/first-screen/four.webp)

![The same on a phone](img/first-screen/four-phone.webp)

### Mist

![Mist after the recut, dark and light](img/first-screen/mist-recut.webp)

His two photographs under Lebanon's cedars, joined into one forest inside the trunk they share, with fog in the page's own colour between the trees. The name stands in the fog: the trunk is the space between its two words, the boughs pass in front of the letters, and he looks up at it. A mouse moves the layers by their depth. No WebGL and about 130 KB in all, less than the single photograph it replaces.

**How:** four layers in one length unit, so nothing slips at any size: far trees at 17 to 20 % over the fog; the name; a blurred copy of the near layer's outline, filled with the fog's colour on a tiny canvas, so the letters sink into it where something passes in front; the near trunk, boughs and Rami as an AVIF with alpha. Because the fog is the page's colour, it works in light and dark, in any accent. **Also suits:** any portrait or product with a clean outline and a big word. **Watch for:** each layer needs its own fade at the edges, or a straight line shows where its box ends; draw the fades into the pictures, because as CSS masks they took it from 59 frames a second to 42. The first cut-out was made by a dark-or-light threshold and Rami saw it at once ("poor cutout of the tree and me"): straight trunk, chopped boughs, soft elbows. What works is tracing: his outline by hand on an enlarged view with the shadows lifted, the trunk and ten boughs as widths along a line, each edge then moved to where the photograph goes from dark to light; needles kept as ink that fades with distance from the bough; colour along every rim taken from just inside it. A head needs its own pass ("my hair and glasses, my head needs a better cutout"): the first trace gave him a smooth helmet and only the arm of his glasses. Read the outline at 8 to 16 times (brow, socket, cheek and beard each have their own line); grow short hairs out of the edge, 1 to 2 pixels, a little uneven, instead of blurring it; put back what the background hid, here the lens seen from behind with its thin rim; and even out the green and purple blocks that compression leaves in dark hair.

![Him, close up, on the light page and the dark one](img/first-screen/mist-head.webp)

### My signature, very large, three ways (2026-12-23, Cedar picked)

![Written and Cedar, on a laptop and a phone; Carved in the light](img/first-screen/arabic.webp)

Rami on Archer: "I like that it is written in Arabic. I just don't like how it's implemented. I like the big, very big Arabic word." Then: "make the Arabic word exactly like my signature. It is the most nicest way you can write my name ever", and he meant the brush signature that was already on the contact card (`public/images/home/sig.png`). So the word is that signature, and nothing is hung on it: no bird, no string, no line telling anyone to pull.

- **Written** ([`code/first-screens/written`](code/first-screens/written/)): the signature alone, signing itself once as the page opens. **How:** each of its four strokes is traced as its own outline, so the thick and thin and the pointed ends are the brush's own. It is uncovered by a mask: a wide line drawn along the way the pen went, with `pathLength="1"` and one dash. CSS alone, 2.4 KB. **Also suits:** any signature, logo or lettering that has to look written. **Watch for:** the brush's rough edge is lovely at 100 pixels and looks like bad pixels at 1,300, so even it a little before it goes large.
- **Cedar** (live from 2026-12-24 until Tree left the next day; [`code/first-screens/cedar-middle`](code/first-screens/cedar-middle/)): Mist, with the signature in the fog. The trunk and the boughs cross only its long strokes; the م and the ا stand in the gaps between the branches. On a phone it goes above the boughs. **Also suits:** any photograph with something upright in front. **Watch for:** place it by its smallest part, not its middle, and check a sideways phone and a very wide screen, where it slid under the menu.
- **Carved** ([`code/first-screens/carved`](code/first-screens/carved/)): the same strokes cut into the page in a V, lit by the mouse. **How:** one 26 KB picture says for each point which way its nearest edge faces and how deep the cut is; a dozen lines of shader do the light, and a frame is drawn only while it moves. **Also suits:** any logo or numeral, a trophy page. **Watch for:** take the wall's direction from the edge evened a long way along it, or the brush shows as ripples; the weakest of the three on a phone, where the cut is only a few pixels wide.

Benched before these: رامي drawn by script with a broad pen, with the trunk standing in for its ا, and a heavy Noto Kufi version of Carved. Handsome, but anyone's.

### Archer (benched)

Rami is Arabic for archer. رامي is written across the whole screen, and the stroke that Arabic lets a writer stretch between two letters is a bowstring with his emblem on it. Move across it and it comes along; pull it far enough and it lets go, sings, and sends the bird off, which glides back and lands. It draws itself once by itself.

**How:** SVG. The string's shape is the sum of the first twelve ways a real string held at both ends can move, each with its own pitch and decay, so it starts as a triangle and settles as a curve. The fringe's two colours part by how far it is bent. Nothing runs at rest. **Also suits:** a divider, a progress line, any Arabic wordmark. **Watch for:** letters must be outlines from one font, with the stroke's thickness matched to theirs.

### Glass

The name, and his emblem as a piece of glass gliding over it. What is under it is bent, and its edges split into the fringe's two colours: the chromatic aberration he likes, done by an optic. It follows the mouse and never turns over.

**How:** a small WebGL canvas only as large as the bird, moved with it (60 frames a second on a laptop's built-in graphics). The shape is the emblem blown up like a balloon held at its edges (Poisson's equation, 110 passes, a few milliseconds), which makes it round everywhere; a plain distance to the edge gave a hard ridge that looked like chrome. Twelve samples of the letters, each bent a little more than the last; where the first ones see a letter and the last do not, the edge is amber, and the other way round it is green (the difference drives a mix, so any two colours work). **Also suits:** a logo on any page with large type. **Watch for:** keep it off small text.

### Spelled (benched)

RAMI over KRONBI, as large as the screen allows, both rows the same width. Each letter is the first letter of something he has done: Rover, Autonomous race car, Mentoring, Ishara; Keeping runways safe, Rotor loss, OmniSign, NASA Space Apps, BEMO, IMU dashboard. One letter at a time is a window onto the thing itself, with one line under the name; point at a letter to open it, click to go there. On a phone the picture is also shown whole under the name.

**How:** the letter's outline as a CSS mask over an image or a film, one film playing at a time. **Also suits:** a team page, a chapter index. **Watch for:** films on black leave a hole in the word, so those are drawn over a tone with `mix-blend-mode: screen`.

### The cedar at the left, and the signature on its own (2026-12-25, picked: Tree left)

![The cedar at the left; the signature on its own](img/first-screen/left-and-signed.webp)

Rami: "the tree not being in the center but being to the left, because it's kind of annoying that it's in the center. And I like my signature a lot, so can we create a new first screen also that has my signature that maybe without the tree". He tried both on the real page beside the live one and picked **Tree left** the same day.

- **Tree left** (live: `hero.tsx`, `hero.css`): the trunk frames the page at its left edge, its boughs reach over the top, and the signature stands whole in the open fog between the trunk and him. **How:** the trunk and he were one cut-out and are now two, so each can stand where the screen wants it. **Also suits:** any picture with something upright that can hold an edge and leave the middle to the words. **Watch for:** on a wide, low screen the signature's long stroke meets his head, so there it goes higher.
- **Him in the fog** (2026-12-27, after "my cutout looks cheap"): a cut-out looks pasted on when its blacks are deeper than the scene's, its edge is sharper than a lens, and none of the scene's light is on it. So the jacket's blacks were lifted to the scene's and taken off blue, the hairline softened, and the clearing behind him brightened. The light on his edges is a picture of its own used as a mask (`him-light.webp`), filled with a colour of the look, so one file serves the dark and the light. **Also suits:** any person or object placed in a scene that has two looks.
- **Signature** ([`code/first-screens/signed`](code/first-screens/signed/)): the signature is a path through the air. It is first seen from the side, where it means nothing, and as it is signed the view comes round to the one place where it reads رامي. The mouse leans the view, scrolling takes it apart again, and its shadow on the ground is always the path. **How:** every point is pushed nearer or further along the line it is seen on, so from straight ahead it is the signature to the pixel. Plain WebGL, a few hundred points, no library; without WebGL it signs itself flat. **Also suits:** a logo, a word or a number that should be found and not only read; the opening of a video.

### Rejected: four formats for the whole page

Plates (picture right, words left), Index (one list with a window beside it), Years (his life by year) and Case (cut-out objects in a fitted case). Rami: "the current ones are horrible, to be honest"; he had only meant the first screen. Taken out of the code.

![The four rejected formats](img/home-formats/homes.webp)

**The lesson:** when he says "home page" or "landing page" he means the first screen. Neat is not the same as nice: these measured well and had no idea in them.

### The four buttons (Kashida, picked 2026-12-23)

![Each button at rest and pointed at](img/home-formats/buttons.webp)

- **Bird**: the arrow is his emblem. It turns to where the link goes, and pointed at, it flies out of the button and back in from behind. Straight down it reads as a plant, so down is a dive at 48°.
- **Kashida**: Arabic stretches a stroke to fill a line. A tapering stroke runs from the word to the bird; pointed at, word and bird draw apart and the stroke stretches between them. The width never changes. **Live** in `src/components/vneo/go.css`. **Watch for:** the parts sit without a gap, so anything between the word and the stroke (a count) needs its own margin.
- **Beak**: no arrow; the button's own end is drawn with the emblem's curve, and reaches forward when pointed at. A mask of a rectangle and one small SVG.
- **Focus**: the edge is split into green and magenta, and comes together when pointed at.

### The sentence with a picture behind each phrase, on the home page and on About (Stroke, picked 2026-12-24)

![Stroke on the home page, dark and light](img/first-screen/stroke.webp)

![Focus, Line and Stroke on About, in the light](img/first-screen/sentence.webp)

Rami on the Marker with its pen: "It's not elegant. It ruined the website. I want something that is elegant. I'm subtler than this." Nearly every line was a block of colour, and a drawing of a highlighter lay on the words. All of it is gone: no blocks, no pen, no note, no slideshow on arrival, and the sentence is one step smaller and lighter.

- **Focus** ([`ways.css`](code/sentence/ways.css)): the sentence is there whole; a second after it is seen the rest steps back and the phrase whose picture is up stays in full ink. Point at another and that one comes forward. The one bright phrase beside its own picture is the hint. **How:** two colours of ink and one 0.45 s fade; nothing is drawn. The quiet ink is `--ink3`, which still passes 4.5:1. **Also suits:** a list of services, a table of contents, any long sentence that has to hold several links. **Watch for:** one phrase must always be lit; all of them dim reads as unfinished.
- **Line** ([`ways.css`](code/sentence/ways.css)): a hairline under every phrase, the site's colour drawn over the one shown. The clearest about being links, but on About, where nearly every word is in a phrase, it looks like ruled paper.
- **Stroke** (picked, live: `src/components/vneo/say.tsx`, `say.css`): Focus, and under the one bright phrase the marker at a third of the letters' height. He turned down the full marker and kept this: the idea was right, the amount was wrong.

**The lesson:** when a phrase fills most of a sentence, mark what is chosen, never everything that could be. And no drawn props on words.

### Earlier: the highlighted sentence (Marker, benched)

![The pen at rest, marking, and pointed at](img/first-screen/pen.webp)

![The Marker on the home page and on About](img/first-screen/marker.webp)

The old one was dim until pointed at, so it read as unfinished links, and nothing showed what a phrase stood for. Now the words are at full strength and each phrase has one picture of the work itself.

- **The pen** (2026-12-23, dropped the same day): nothing said the phrases could be pointed at. A small highlighter does the marking, uses its last stroke on a short note in the space below ("Point at a phrase, or click it"; "Tap a phrase to open it" on a phone) and lies down beside it. Point at a phrase and it comes back, marks it, and goes home, so it never lies over words being read. The tip's path is read once from the phrase's own line boxes and handed to the browser as one animation on the same curve as the CSS stroke. **Also suits:** any first-use hint: let the thing itself demonstrate, then leave a note where it stops.
- **Marker** (picked, then dropped 2026-12-23): a highlighter goes over the phrases in reading order, once, with each one's picture beside it; the marks stay, and the picture stays on the last phrase marked or pointed at. Never his face. One background gradient on an inline element, `box-decoration-break: slice`, so the stroke runs on across line breaks. On a phone the phrase nearest the reader's eye is the one shown.
- **Spotlight** (not picked): one phrase at a time as a solid block, with the work it stands for named underneath.
- **Backdrop** (not picked): the photograph fills the band behind the sentence and changes with the phrase.

Tried and dropped: strips of the photograph as the highlight itself. Untidy, and hard to read over several lines.

## The picture people see when the site is shared (2026-12-24)

![The share picture](img/first-screen/share-card.webp)

Rami: "update the preview image of my website. Don't put my image in it." It is the first screen without anybody in it: the signature in the fog behind the cedar, his name and what he does, large enough to read at the 360 px a chat app gives it. **How:** [`tools/share-card/card.js`](tools/share-card/card.js) lays it over the running site, so its colours, type and signature are the page's own, and photographs it at twice the size; [`finish.py`](tools/share-card/finish.py) halves it and adds a trace of grain, because a slow dark gradient shows steps in a JPEG. **Also suits:** a card for each article or project, by changing the words. **Watch for:** give a new picture a new file name, or apps go on showing the one they remember.

---

## The first screen, eight takes

Built 2026-11-27. Rami felt the hero (his name beside a 3D drone) made him look like one niche: "I'm more than a niche, I am Rami". All of them keep his name as the headline, in the same type, with the title, the valedictorian line, the three buttons and "Beirut · Lebanon". They differ in what stands beside the name. Rami compared them in place with a development-only switch (`?hero=…` and a corner toolbar, deleted once he picked). **v6, "Cedars, open", was the hero** until Cedar took its place on 2026-12-24; it is in [`code/first-screens/cedars-open`](code/first-screens/cedars-open/). The others stay in the code, unused: `hero-v2.tsx` … `hero-v8.tsx`, and the drone as `hero-drone.tsx`.

New photographs: two of Rami from behind under Lebanon's cedars, with a tan backpack carrying a Lebanese flag patch and a "DRONE PILOT" patch (`public/images/vneo/rami-cedars-1.webp`, `-2.webp`, and `-sm` versions for phones). They were converted from the iPhone's HEIC with the location metadata stripped (`convert … -strip`).

### v1 · The drone (as it was)

![v1, the name beside the drone](img/hero-v1-desktop.webp)

The E58 in WebGL over a contour terrain, with callouts and live readouts. It's beautiful, but it says "drones".

**Status.** Benched as the hero (2026-11-27), now `src/components/vneo/hero-drone.tsx` (`HeroDrone`, the drone itself in `src/components/v2/home/specimen.tsx`). Rami may use it in another section: it would suit the FPV drone's project page, or the drone-control bootcamp page, where "drones" is the point.

### v2 · Under the cedars

![v2, Rami under the cedars](img/hero-v2-desktop.webp)

**The idea.** The person replaces the drone. The cedar photograph stands where the drone's plate was, and the ID-lock brackets (the site's identity mark) close on him, tagged `ID LOCK · RAMI`, not on his name. Pointing at the photo reveals two callouts on his backpack patches: "Lebanon" and "Drone pilot". Drones become one patch on his bag.

![v2, the patches pointed at](img/hero-v2-desktop-point.webp)

**Motion.** The name lands as before. The photo comes into focus out of the fringe, then the brackets travel from the photo's corners to close on him. **Phone:** the photo under the text at 4:5. There, the lens's colour split is off, because on a busy canopy it turns to grain without a pointer to steer it. **Code.** `hero-v2.tsx`, `hero-v2.css`. **Reuse it for** any portrait that should say "this is the person", with an ID lock on them, not on a caption.

<img src="img/hero-v2-phone.webp" alt="v2 on a phone" width="260">

### v3 · Contact sheet

![v3, a contact sheet of his life and work](img/hero-v3-desktop.webp)

**The idea.** A photographer's proof sheet of his life and work, three film strips of three frames. Each frame is a verb: built, flew, walked, mentored, spoke, organized, measured, won, me. All rest in the Sage duotone. The cedars frame is the pick, ringed in grease pencil. A loupe (hover or focus) lifts a frame, brings its colour back and writes its note in the margin. Breadth at a glance; the drone is one frame of nine.

![v3, a frame under the loupe](img/hero-v3-desktop-point.webp)

**Motion.** The frames develop one by one from a paper tone, half a beat apart, then the loop draws round the pick. **Phone:** each frame has its verb and line printed under it. **Code.** `hero-v3.tsx`, `hero-v3.css`. **Watch out.** Nine full-size images: cut ~480 px versions if it ships.

<img src="img/hero-v3-phone.webp" alt="v3 on a phone" width="260">

### v4 · One sentence

![v4, the name and one sentence with pictures inline](img/hero-v4-desktop.webp)

**The idea.** Typography is the hero and the sentence is the portfolio: "RAMI [his face] KRONBI." then "I build machines [rover] that move on their own, cameras [road speed] that understand what they see, and software [Bsheel] and courses [DevFest] that people use." Small pictures sit inline after their nouns. Pointing at a phrase lights it, colours its picture and floats a preview card with the project's name.

![v4, a phrase pointed at](img/hero-v4-desktop-point.webp)

**Motion.** The words rise one sixteenth-note triplet apart, each picture popping in with a fringe as its word lands. **Note.** It's the "What I build" section's sentence. If this ships, that section loses its sentence and keeps only the portrait, or goes. **Code.** `hero-v4.tsx`, `hero-v4.css`.

<img src="img/hero-v4-phone.webp" alt="v4 on a phone" width="260">

### v5 · Specimen: Rami

![v5, Rami as the specimen](img/hero-v5-desktop.webp)

**The idea.** Keep the drone's instrument plate, but the specimen is Rami. His profile portrait is labelled in the drone's callout language with his own loop: SENSE (the eye, computer vision), DECIDE (the head, control and robotics) and SHARE (the mouth, teaching, talks, mentoring). The readouts are NOW 3 roles, PROJECTS 19, TOP 10 6× and a BEIRUT pill. Pointing at a callout opens three examples from his work.

![v5, a callout opened](img/hero-v5-desktop-point.webp)

**Motion.** The portrait focus-pulls in; the three leaders draw one per beat, their labels decoding out of glyph noise; the readouts count up once. **Code.** `hero-v5.tsx`, `hero-v5.css`. **Reuse it for** an "about me" that explains a person the way a spec sheet explains a machine.

**Status.** Benched (2026-11-27): its plate language lives on in v8, on the cedar photo.

<img src="img/hero-v5-phone.webp" alt="v5 on a phone" width="260">

### Round two: the cedars and the specimen, as pairs

**Picked (2026-11-27): v6, Cedars, open.** It said "I am Rami" most directly, with no frame or instrument panel between the visitor and him. It was the calmest of the three, the best on a phone, and it pairs with the portrait plate below without two frames in a row. v2 and v8 were the other finalists and are benched. The photo ships as AVIF at 600, 1050 and 1500 wide (77, 220 and 400 KB at quality 30, indistinguishable at 1:1 on the foliage), with WebP as the fallback.

Rami liked v2 (cedars, his favourite) and v5 (specimen), and dropped v3 and v4 (benched in the code). He also noticed that v5 and the "What I build" section under it clashed: the same studio portrait twice in a row. So the hero and that section are now designed as **one pair**. A hero that shows the studio portrait pairs with the section showing him under the cedars, and every cedars hero pairs with the portrait: outdoors, then the studio. `Build` takes `photo="portrait" | "field"`; the comparison switch mapped each hero to its section, so it flipped both. With the cedars hero, the section shows the portrait (the default).

![the section under v5: the field plate, the lock on him](img/hero-v5-build-field.webp)

#### v6 · Cedars, open

![v6, the cedars opening up the whole hero](img/hero-v6-desktop.webp)

**The idea.** No frame: the cedars open up the whole hero. The photograph bleeds in from the right and fades into the page toward the name; he stands whole at the lower right with the ID lock on him, and the name sits over the shade of the big trunk. The photo arrives with one slow "breath", like a camera finding focus: the canopy sharpens first, then him. **Phone:** the cedars fill the screen behind the name, with the lock and the patch callouts on him. It is the strongest of the set on a phone. **Code.** [`code/first-screens/cedars-open`](code/first-screens/cedars-open/) (the hero from 2026-11-27 to 2026-12-24).

<img src="img/hero-v6-phone.webp" alt="v6 on a phone" width="260">

#### v7 · Cedars, matched

![v7, two frames matched by SIFT](img/hero-v7-desktop.webp)

**The idea.** Identity the way a vision system establishes it. Both cedar photos sit side by side, with real correspondences between them: SIFT, a ratio test and RANSAC, run on the photos (`docs/design-ideas/tools/cedars-match.py`, output in `src/content/vneo/cedars-matches.json`: 23,414 and 22,451 keypoints, 685 matches, 491 kept). Faint Sage lines on the trees, brighter fringed lines on him, then one ID lock closes on him in both frames at once. His own field, applied to himself. **Code.** `hero-v7.tsx`, `hero-v7.css`. **Watch out.** Re-run the script if the photos change.

**Status.** Benched (2026-11-27). It's a strong idea for a computer-vision project page, or a "how I see" piece.

<img src="img/hero-v7-phone.webp" alt="v7 on a phone" width="260">

#### v8 · Cedars specimen

![v8, the cedars on the instrument plate](img/hero-v8-desktop.webp)

**The idea.** v2 and v5 combined: the cedar photo on the specimen's instrument plate, with callouts for what you can see from behind. SENSE marks his eyes (looking up at the canopy), LEBANON the flag patch ("where I build"), and FLY the drone-pilot patch ("a 5-inch FPV I built and tuned"). Each opens three examples. The readouts are NOW 3 roles, PROJECTS 19, TOP 10 6× and BEIRUT; the caption is "Rami Kronbi, in the field."

![v8, a callout opened](img/hero-v8-desktop-point.webp)

**Code.** `hero-v8.tsx`, `hero-v8.css`.

<img src="img/hero-v8-phone.webp" alt="v8 on a phone" width="260">

---

## GitHub profile header, six rounds

Built 2026-12-09 for the profile README at github.com/Kronbii (repository `Kronbii/Kronbii`, cloned at `~/repos/Kronbii`). Rami wanted the README shorter and still, with no animation, and something new, elegant and less cluttered in place of the ASCII portrait card. Every option is a 985-wide SVG card in Sage light and dark, with the same words: "EMBEDDED ROBOTICS · VISION", his name in Newsreader italic, "I build for society.", and "Oreyeon · CNRS-L · Chronos". The name is set as outlines (fontTools, with the font's own kerning), so GitHub shows it exactly as drawn. Only the picture beside or around the name changes. Each image below is light on the left, dark on the right.

**Live: the emblem island** (round 6, A), drawn by `island.py` in the README repo with a phone version. **Nothing else was thrown away.** The scripts that draw every option are in `tools/readme-headers/` (see _Rebuilding_ below), and the old ASCII card is still generated daily by the README's workflow, so it can come back with one README block.

**What Rami said, in short.** He loved the portraits at first, then asked for no more variations with his photo. Arbitrary choices get questioned: "why emphasis on K?", "why a lens? why not something more relevant?". Every motif should come from his own work. Too-literal national symbols are out: the cedar felt like "omg I'm Lebanese". The contour map he called "amazing … I might choose it even if it's not relevant", and the emblem constellation "the nicest of all". The live header combines the two.

### Round 1 · First takes (rejected: "something elegant and creative and aesthetic")

- **Portrait card**: the Sage portrait beside the name. ![r1-portrait-card](img/readme-header-r1-portrait-card.webp)
- **Name plate**: the emblem and type only. ![r1-name-plate](img/readme-header-r1-name-plate.webp)
- **Photo banner**: the 16:9 portrait as a strip, name on the green. ![r1-photo-banner](img/readme-header-r1-photo-banner.webp)
- **Plain text**: a markdown heading and text links (no image; `v4_page.py`, `text_header`).

Code: `readme_v4.py` (`header_portrait`, `header_plate`, `header_banner`). The same round settled the sections: _Where I work_ as one row per place with two lines under it (live, `parts.py` `work_svg`), with the older full cards kept as `work_card_svg`; _What I build_ as natural-colour photo cards (live, `cards.py`), with a Sage-duotone version (`readme_v4.py`, `build_card(…, 'duo')`) and a plain list.

### Round 2 · Portraits, and the first type-only ideas

His profile is cut out of `public/images/vneo/portrait-sage.webp` by saturation (the backdrop is green, he is grey) and redrawn. `headers.py`.

- **Engraving**: horizontal lines that swell with the shadows, like a banknote. ![r2-engraving](img/readme-header-r2-engraving.webp)
- **Contour portrait**: the face as a topographic map. ![r2-contour-portrait](img/readme-header-r2-contour-portrait.webp)
- **Off-register halftone**: dots with green and magenta copies. ![r2-halftone](img/readme-header-r2-halftone.webp)
- **Lens**: type only, a lens over the K splits it into green and magenta. ![r2-lens](img/readme-header-r2-lens.webp)
- **Letterpress**: type only, the emblem large and faint behind. "Fine." ![r2-letterpress](img/readme-header-r2-letterpress.webp)

### Round 3 · Portrait mixes (stopped halfway: "enough variations with my image in it")

`headers2.py`. Some were left unfinished when he redirected: the lens over the engraving is muddy, the point cloud's rings run the wrong way, the one-line drawing reads as noise, and the detection label is clipped. To finish them, you would:

- draw the magnified engraving at full ink inside the lens;
- give the point cloud gently curved horizontal scan rows;
- use about 4,000 points with stronger tone contrast for the one-line drawing;
- put the detection label inside the box's top corner and drop the ear-to-chin line.

- **Engraving + lens** ![r3-engraving-lens](img/readme-header-r3-engraving-lens.webp)
- **Hairlines**: ruled lines across the card that swell into the face. ![r3-hairlines](img/readme-header-r3-hairlines.webp)
- **Ridgelines**: rows of lines lifted by the silhouette. ![r3-ridgelines](img/readme-header-r3-ridgelines.webp)
- **Word portrait**: the face written in tiny letters ("robotics · embedded systems · …"), the refined heir to the ASCII card. ![r3-word-portrait](img/readme-header-r3-word-portrait.webp)
- **Circuit traces**: the silhouette routed as PCB traces with vias, a pad for the eye. ![r3-circuit](img/readme-header-r3-circuit.webp)
- **Point cloud** (unfinished) ![r3-point-cloud](img/readme-header-r3-point-cloud.webp)
- **Photo through a lens**: the real photo in a round lens with a fringed rim. ![r3-photo-lens](img/readme-header-r3-photo-lens.webp)
- **Chromatic engraving**: the engraving printed out of register. ![r3-chroma-engraving](img/readme-header-r3-chroma-engraving.webp)
- **Detected**: the engraving with a detection box and face keypoints. ![r3-detected](img/readme-header-r3-detected.webp)
- **One line** (unfinished): a single travelling-salesman line. ![r3-one-line](img/readme-header-r3-one-line.webp)

### Round 4 · No photo

`headers3.py`. He liked the focus pull, the lens diagram's idea, the specimen, the contour map and the constellation.

- **Focus pull on the K**: shallow depth of field, letters fringing as they leave focus. "Why emphasis on K?" ![r4-focus-on-k](img/readme-header-r4-focus-on-k.webp)
- **Lens diagram**: chromatic aberration as an optics drawing. "Why a lens?" ![r4-lens-diagram](img/readme-header-r4-lens-diagram.webp)
- **Type specimen**: baseline, x-height, cap height and slant ruled and dimensioned. "Very nice." ![r4-type-specimen](img/readme-header-r4-type-specimen.webp)
- **Print proof**: fringed outlines, crop marks, registration targets, a colour bar. ![r4-print-proof](img/readme-header-r4-print-proof.webp)
- **Lens + letterpress** ![r4-lens-letterpress](img/readme-header-r4-lens-letterpress.webp)
- **Cedar in ruled lines**: too literal. ![r4-cedar](img/readme-header-r4-cedar.webp)
- **Step response** ![r4-step-response](img/readme-header-r4-step-response.webp)
- **Contour map**: "amazing". ![r4-contour-map](img/readme-header-r4-contour-map.webp)
- **Emblem constellation**: "the nicest of all". ![r4-emblem-constellation](img/readme-header-r4-emblem-constellation.webp)
- **Monogram** ![r4-monogram](img/readme-header-r4-monogram.webp)

### Round 5 · Every motif from his own work

`headers4.py`. His notes: focus B over A; of the diagrams only the arm and the scan ("too specific maybe"); the rover route over the survey.

- **Focus, fields**: the name sharp; robotics, embedded systems and computer vision blurred in front and behind. ![r5-focus-fields](img/readme-header-r5-focus-fields.webp)
- **Focus on the people**: "I build for society." sharp, the name soft. Preferred. ![r5-focus-society](img/readme-header-r5-focus-society.webp)
- **Sensor fusion**: a green prediction and a magenta measurement fuse into one estimate (Kalman). ![r5-sensor-fusion](img/readme-header-r5-sensor-fusion.webp)
- **Feedback loop** (easyPID) ![r5-feedback-loop](img/readme-header-r5-feedback-loop.webp)
- **Camera model** (pinhole projection) ![r5-camera-model](img/readme-header-r5-camera-model.webp)
- **Quadrotor**: Betaflight's motor order, green props clockwise, magenta counter-clockwise. ![r5-quadrotor](img/readme-header-r5-quadrotor.webp)
- **Arm kinematics** (the landmine rover's arm) ![r5-arm-kinematics](img/readme-header-r5-arm-kinematics.webp)
- **LiDAR scan** (the rover's SLAM) ![r5-lidar-scan](img/readme-header-r5-lidar-scan.webp)
- **Survey flight** over the contours ![r5-survey-flight](img/readme-header-r5-survey-flight.webp)
- **Rover route**: A\* across the hill, around the steep ground. ![r5-rover-route](img/readme-header-r5-rover-route.webp)
- **Project constellation**: eight public projects as stars. ![r5-project-constellation](img/readme-header-r5-project-constellation.webp)
- **Orion**: real J2000 positions, M42 in the sword, for the star tracker. ![r5-orion](img/readme-header-r5-orion.webp)
- **GNSS sky plot** (illustrative satellites) ![r5-gnss-skyplot](img/readme-header-r5-gnss-skyplot.webp)

### Round 6 · Mixing the favourites

`headers5.py`.

- **Emblem island**: the contour map, with land shaped like his emblem; the summit ringed in green and magenta. **Live.** ![r6-emblem-island](img/readme-header-r6-emblem-island.webp)
- **Name as a summit**: the name ringed by contour lines, specimen and map together. ![r6-name-summit](img/readme-header-r6-name-summit.webp)
- **Constellation over the map** ![r6-constellation-over-map](img/readme-header-r6-constellation-over-map.webp)

### Rebuilding

The scripts import `card.py` and `parts.py` from `~/repos/Kronbii` and the font bundled there (`fonts/newsreader-italic.woff2`). Each writes its SVGs into the git-ignored `tmp/readme-preview/v4/`. `v4_page.py` builds the comparison page there (served by the `readme-preview` launch entry, port 3310). `backlog_images.py` remakes the screenshots above, and `shoot.py` makes contact sheets for checking (`PRE=h5 python3 shoot.py <dir> <names…>`). Needs numpy, OpenCV, Pillow, fontTools, SciPy (for the one-line drawing), `rsvg-convert` and Google Chrome.

To swap the live header for one of these, port its function into `island.py` (or a sibling script) in the README repo and give it a phone version, as `island.py`'s `phone()` does: README pictures need a 320-unit twin, or the text shrinks to a third on phones.

**Watch out.** Double quotes inside an SVG's `aria-label` break the whole file: `esc()` only escapes `&<>`, so use curly quotes. Light and dark need their own ink: dark-mode engravings draw the light, so dark sweaters vanish. Keep `mix-blend-mode` fringes to two pens (multiply on light, screen on dark), as the rest of the README does.

---

## Controls: a project's colour and icon

Built 2026-12-15 for Cockpit, after Rami asked for the "ability to customize color, etc..." of the projects in the sidebar, "maybe also add an icon". He agreed it from a mock-up drawn over the real app, then picked the hand-picked icon set over searching the whole icon library. It is the way to let someone give a thing in a list its own colour and symbol: a project, a calendar, a tag, a folder.

![the picker open beside a project in Cockpit's sidebar: the project's tile and name, twelve colour swatches with a tick on the chosen one, a search box, and a grid of line icons whose first square is the project's initial](img/controls-project-look.webp)

**What it is.** A small panel with three parts under the project's own tile and name: twelve round colour swatches in two rows of six (the chosen one ringed and ticked), a pill search box, and a grid of line icons eight across, six rows tall, scrolling for the rest. The first square of the grid is the project's initial, which means "no icon". A quiet foot says "Saved as you pick" beside a Reset pill. It opens from the thing it changes: a right-click on the project's row (beside the row, past the sidebar's edge), the project page's ··· menu, or the project's tile next to its title (under the tile).

**Why it works.** Nothing to confirm: every click is the answer, and the tile in the panel's head, the sidebar row and the page title all change at once, so the result is judged where it will be seen. The colours are the app's own categorical palette (Juno's eight plus teal, magenta, brown and grey, each with a light and a dark value), so any pick sits with the rest of the system. The initial stays the default, so a list where nobody has picked anything looks exactly as it did; the colour by order (by when each project was made, so reordering never repaints) only gives way to a colour someone chose. Search takes everyday words as well as icon names: "uni" finds the graduation cap, "cedar" the pine tree.

**How it is built.** `components/project-look.tsx`, `lib/project-look.ts` and `app/styles/look.css` in `~/repos/cockpit`. The choice is saved as two names (`teal`, `satellite`) in nullable columns; the list of names, with each icon's search words, lives in one file that both the server (which refuses anything else) and the picker read. One picker serves the whole app from a provider at the frame (`LookProvider`), so any tile can open it and every tile reads the same pending picks: React's `useOptimistic` shows a pick everywhere at once while it saves, and the saved page replaces it. The panel is a `popover="auto"` (light dismiss and Escape for free) placed with `position: fixed` from the element it came from, and kept on screen on scroll and resize. Icons are lucide's, imported by name, so only the offered ones are in the bundle.

**Motion.** The panel rises 4 px into place over 180 ms on the house ease; a swatch grows slightly under the pointer; the tile in the panel's head fades to a new colour. Under reduced motion the panel simply appears.

**Keyboard and screen readers.** The panel is a labelled dialog ("Colour and icon of Research"). Focus lands on the chosen swatch; arrow keys move through the swatches and through the icon grid (up and down by a row), Enter or Space picks, Escape closes and gives focus back to what opened it. Swatches and icons are buttons with `aria-pressed` and their names ("Teal", "Graduation cap"); each group is one tab stop.

**On a phone.** The same panel, never wider than the screen, opened from the page's ··· menu or its title tile (a long press on a sidebar row already drags it, and a right-click doesn't exist).

**Also good for.** A calendar's or a label's colour, a folder or a notebook, a saved search, a person's avatar colour, a dashboard's widgets.

**Watch out for.**

- Keep the palette small and the system's own: free colour pickers give clashing tiles that ignore light and dark.
- A sidebar row that can be dragged and right-clicked: let the drag sensor take the left button only, and leave touch long-presses to the drag.
- Opened from inside a modal dialog (the phone's sidebar drawer), a popover rendered outside it is inert: open it from the page instead, or render it inside the dialog.
- On touch screens a hover-only control is always shown, so anything that steps aside on hover (an open count next to an unfold arrow) needs its own place there.

---

## A quieter tasks page: tick, tabs, cursor, motion

Built 2026-12-16 for Cockpit, after Rami asked for smoother motion and more polish without making the app slow, a nicer tick than the circle, a better cursor, and a tasks header with less clutter. Each option was drawn as a mock-up over his own tasks page, in light and dark, to choose from. Four ideas came out of it, each reusable on its own: the tick, the view tabs, the cursor and the motion rules. Code in `~/repos/cockpit`; it shipped as Cockpit PR #29.

![Cockpit's tasks page after the pass: a project title in the serif, a calm add field, the words List, Board, Table and Calendar on one hairline with List underlined, and a category of tasks whose soft-square ticks show in progress as a filled inner square and high priority as a red edge](img/quiet-tasks-page.webp)

<img src="img/quiet-tasks-phones.webp" alt="the same page on a phone, with the view words turned into icons over the underline, beside the Ideas page with All, Ideas and Projects as plain words" width="520">

### The tick: a soft square that says the status

![four takes on the tick, one over the other on the same five tasks: Now (circles, in-progress pills, red flags), A (soft squares, pills and flags kept), B (soft squares, a red edge for high priority, no flag), C (lighter circles with a faint tick)](img/status-tick-options.webp)

**What was explored.**

- _Now_: a circle, half filled for in progress, beside an IN PROGRESS pill, a red flag for high priority, and a red stripe on board cards.
- _A · Soft square_: a square with soft corners. In progress is a smaller filled square inside it; under the pointer a faint tick shows what a click will do. The pills and the flag stay.
- _B · Soft square with a red edge_: A, plus a red edge for high priority, so the flag goes. **Chosen.**
- _C · Lighter circle with a faint tick_: the circle kept, thinner, with a faint tick always showing.

![A and B in the dark theme](img/status-tick-options-dark.webp)

**What it is.** One small square per task. Empty: not started. A filled square inside: in progress (teal when it is in QA). A red edge: high priority, on top of any of those. Filled with a tick: done. Since the tick now says the status and the priority, rows and board cards drop the status pills, the flag and the card's red stripe.

**Why it works.** A list is scanned for two things, what is moving and what matters, and one shape at the start of the row answers both, so each row loses two or three badges. The square reads as a box to tick at a glance; the inner square is the same shape smaller, so in progress reads as "started" rather than as another icon.

**How it is built.** CSS on a plain button (`.check` in `app/styles/motion.css`; the `Check` component in `components/tasks/bits.tsx`), with its state in data attributes: `data-doing`, `data-qa`, `data-high`, `data-done`. The box is 19 px with a 1.5 px border at 40 % ink (26 % until the colour pass raised it to 3 : 1 against its card) and 6 px corners. The inner square is the button's own content box painted (`padding: 3px; background: var(--brand) content-box`), so there is no extra element. The tick mark is an SVG used as a CSS mask on `::after` and coloured with `background-color`: the project's colour on hover, the button-text colour (`--brand-ink`) when done, so it reads on every project colour.

**Motion.** Ticked here (not when a done task merely loads), the box pops (scale 0.86 → 1.06 → 1 over 320 ms), the mark draws in from left to right (`clip-path`, 260 ms) and a line sweeps through the title, line by line when it wraps (a `linear-gradient` background on the inline title growing from 0 to 100 %, 300 ms). Reopening draws the line back. Under reduced motion the pop goes; the mark and the line still draw in.

**Keyboard and screen readers.** The tick is a button named "Mark “…” done" or "Reopen “…”". Its tooltip says the status and priority in words ("In progress. High priority. Click when done"), and screen readers read that as its description.

**On a phone.** The same tick; the row's date moves under the title.

**Also good for.** Any checklist where a status pill sits next to a checkbox: a reading list (to read, reading, read), a packing list, a test plan, a recipe's steps, a job-application tracker.

**Watch out for.**

- Colour alone can't carry priority: keep it in words too, in the tooltip and in the task's panel.
- Paint the mark in the accent's text colour, not a fixed dark tick, or it disappears on dark project colours.
- A real checkbox that borrows the class name ("Also put it on my calendar") must stay the platform's own: `appearance: auto` and `accent-color`.

### View tabs: words and an underline

![three takes on the tasks header: Now (uppercase LIST, BOARD, TABLE, CALENDAR in an outlined pill track, Display and Category pills), 1 (plain words on a hairline, the chosen one underlined, Display as an icon), 2 (a grey track with the chosen view as a white tab)](img/view-tabs-options.webp)

**What was explored.**

- _Now_: LIST, BOARD, TABLE, CALENDAR in uppercase mono with icons, inside an outlined pill track, the chosen one in a tinted pill; then Display and + Category as outlined pills, and an add bar always showing its category, Due and Add.
- _1 · Quiet_: plain words, the chosen one in ink with an underline, all standing on one hairline. Display becomes an icon, New category moves into the ⋯ menu, and the add bar is a calm filled field whose category, date and Add appear once you start typing. **Chosen.**
- _2 · Soft switch_: a grey track with the chosen view as a white tab, icons kept, Display in words.

Rami couldn't choose between 1 and 2 ("idk which looks nicer"), so the quiet tabs went in.

![1 and 2 in the dark theme](img/view-tabs-options-dark.webp)

**Why it works.** Switching views is moving around, not doing something, so it reads best as tabs rather than as buttons. Words on a hairline add no box to a page already made of cards, and the header goes from four outlined groups to one line.

**How it is built.** The `.tabs` rules in `app/styles/motion.css`: 14 px sans at weight 600 in `--ink-3`, the chosen one in `--ink`. The bar's bottom border is the hairline, and the tabs sit 1 px into it so the underline lies on the line. The underline is `<TabGlide />` (`components/motion.tsx`), a span placed last inside `.tabs`. It finds the chosen sibling by its aria state (`aria-current`, `aria-pressed`, `aria-checked` or `aria-selected`), moves with `translate3d` and takes its width (an absolutely placed span, so nothing else lays out again), and measures only when that state or the bar's size changes (a `MutationObserver` and a `ResizeObserver`). Its first placing jumps; later ones glide. Until it is placed, the chosen tab draws its own underline (`box-shadow: inset 0 -2px 0`), so there is never a moment without one. The same component inside a `.seg` pill switch is the sliding pill, keeping a status's own colour (Waiting and High).

**Motion.** The underline glides in 280 ms on the strong ease-out; the new view fades in over 200 ms. Under reduced motion the underline jumps and the view still fades.

**On a phone.** Under 560 px the view words become icons over the same underline. The Ideas page keeps its words (All, Ideas, Projects).

**Also good for.** Any view switcher (list, board, calendar), a profile's sections, a settings page, a dashboard's time range. The soft switch (2) suits a compact choice of two or three inside a toolbar or a form (light or dark, monthly or yearly), and lives on as the `.seg` pill with the same glide.

**Watch out for.**

- Never leave a transform on a view's container: it becomes the frame for any `position: fixed` element inside it. Cockpit draws a dragged task fixed, so the view fades in with opacity only.
- Keep the choice in one place, the aria state: the glide reads it, so the underline, the keyboard and screen readers always agree.
- `.tabs` needs `position: relative` and `isolation: isolate`, so the glide (z-index −1) sits under the words but not under the page.

### The cursor: a quieter lock-on

**What was explored.**

- _A quieter lock-on_: the site's lock-on cursor without its noise. **Chosen.**
- _A soft dot that grows_, as on an iPad: a round highlight that swells to cover the button under it and shrinks back to a dot.
- _The system cursor by default_, with the lock-on as a setting.

**What changed from the site's cursor.**

- No generic tags. The site's cursor names every action (Open, Press, Toggle, Show); here a tag appears only when it says something a hover can't: External, Download, Email, or a name set with `data-lock`.
- Only compact things are framed: buttons, pills, links. Anything wider than 360 px or taller than 96 px (a task row, a card) has its own hover and is left alone. This is decided once per target, not on every move.
- The brackets take the colour of what they point at, read from the target's `--brand`, so inside a project they are the project's colour.
- A critically damped spring (ω 20 when locked on, 30 when free): it eases out of its start and into its goal and never overshoots. It is stepped in 1/120 s slices, so a late frame doesn't make it jump.
- Idle when still: it stops asking for frames the moment it settles, within about half a second of the pointer stopping, and measures its target in the pointer, scroll and resize handlers, never in the animation loop. The old one ran every frame for as long as anything was hovered, measuring the target each time.

As before: the dot sits exactly on the pointer and disperses into green and magenta when moved fast, a press tightens the brackets, it lives in the top layer (a manual popover, raised again whenever a dialog or popover opens), it is for fine pointers only (touch keeps the platform's behaviour), reduced motion snaps, and with the lock-on turned off (`html[data-cursor-pref="off"]`) the dot alone stays.

**Why it works.** In a tool used all day, a word on every button is read once and then becomes noise, and a frame around a full-width row is a box around a box. The matching colour ties the cursor to where you are.

**Code.** `components/cursor.tsx` in Cockpit; the site's version is `src/components/vneo/cursor.tsx`.

**Also good for.** Any desktop app in the house identity. The two alternatives have their own places: the growing dot suits a playful or touch-first interface, and the system cursor suits apps that other people use for long stretches, where a custom cursor would be a surprise.

**Watch out for.**

- `getBoundingClientRect()` inside the animation loop can force a layout every frame: measure in the event handlers instead.
- A cursor loop that runs while anything is hovered runs most of the day. Stop asking for frames once it settles.

### Motion rules for an app

**The rules.**

- Only transform and opacity move. The one exception is a category folding, which moves one card's height for a fifth of a second.
- Nothing loops, nothing waits on a timer, and nothing animates on scroll.
- Things arrive in 0.2–0.3 s on a strong ease-out, and leave faster (0.16 s).
- A press dips the thing pressed to 96 % with the `scale` property, not `transform`, so it never fights a position a component sets with `transform`. Wide things like a task row don't dip.
- Cards lift under a mouse only (`(hover: hover) and (pointer: fine)`), so a tap never leaves one stuck in its hover.
- Every dialog, drawer and menu closes the way it opened.
- Reduced motion keeps the fades and drops the travel.

**Tokens** (`app/styles/tokens.css`):

| Token           | Value                             | Use                                 |
| --------------- | --------------------------------- | ----------------------------------- |
| `--ease-out`    | `cubic-bezier(0.23, 1, 0.32, 1)`  | things arriving, answers to a press |
| `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | things moving across the screen     |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)`  | panels that slide in                |
| `--press`       | `120ms`                           | the press dip                       |
| `--leave`       | `160ms`                           | anything leaving                    |
| `--motion`      | `1`, or `0` with reduced motion   | every distance is multiplied by it  |

The older `--ease` (`cubic-bezier(0.2, 0.8, 0.2, 1)`), `--fast` (180 ms) and `--med` (260 ms) stay for colour and border changes.

**Durations.**

| What                            | In                                   | Out     | How                                         |
| ------------------------------- | ------------------------------------ | ------- | ------------------------------------------- |
| A page                          | 240 ms (was 520)                     | —       | fades in, rising 4 px                       |
| A view (List, Board, …)         | 200 ms                               | —       | fades in, opacity only                      |
| The task drawer, wide screens   | 320 ms, drawer curve                 | 160 ms  | slides 32 px from the right                 |
| A sheet (phones, dialogs)       | 300 ms, drawer curve                 | 160 ms  | rises 24 px, sinks 20 px                    |
| The phone menu                  | 300 ms, drawer curve                 | 160 ms  | slides 32 px from the left                  |
| Search                          | 120 ms                               | 120 ms  | fade only: it opens many times a day        |
| Menus, selects, the date picker | 180 ms                               | 120 ms  | grow from their button: scale 0.96 and 4 px |
| The chosen tab                  | 280 ms                               | —       | the underline or pill glides                |
| A category folding              | 240 ms                               | 180 ms  | its height (grid rows 0fr ↔ 1fr) and a fade |
| The toast                       | 260 ms                               | 160 ms  | rises 16 px, sinks 12 px                    |
| A calendar month                | 260 ms                               | —       | slides 24 px from the side you're going     |
| The tick                        | 320 ms pop, 260 ms mark, 300 ms line | —       | see the tick                                |
| The sidebar's words, opening    | 200 ms after 60 ms                   | at once | fade                                        |
| A press                         | 120 ms                               | —       | scale 0.96 (home tiles 0.985)               |
| A card under a mouse            | 180 ms                               | —       | lifts 2 px                                  |

**Reduced motion.** The old blanket rule (every animation and transition cut to 1 ms) is gone. Every distance is written as `calc(var(--motion) * 8px)`, and `--motion` is 0 under `prefers-reduced-motion`, so things still fade in and out but don't travel. The fold becomes a fade, the tab underline and the sidebar jump, the press dip is off, and spinners turn slowly (2.4 s a turn) instead of stopping.

**Closing softly.** `softClose(dialog)` in `components/motion.tsx` marks the dialog `data-closing`, lets its leaving animation play, then calls the real `close()`, so `onClose` and the dialog's return value work as before. A timer (200 + 80 ms) closes it anyway if no animation ends. One capture listener for `cancel` at the root makes Escape close softly too; clicks on the dim background and Close buttons call `softClose` themselves.

**Menus that grow from their button.** `@starting-style` gives a popover its opening state, and `transition-behavior: allow-discrete` on `overlay` and `display` lets it fade out before it leaves the top layer. Each component sets `transform-origin` where it places its menu, so the menu grows out of its button, from above or below.

**Light on the machine.** Measured in headless Chrome on the development build: once things settle, no animations are running and no frames are requested at all; a view switch takes 90–160 ms from click to highlight; the cursor stops asking for frames within about half a second of the pointer stopping.

**Also good for.** Any app used every day: Rami's other tools, admin pages, a web app on a phone. The site keeps its own tempo (the 96 BPM focus pulls under _House style_); these rules are for tools.

**Watch out for.**

- A transform left on a container becomes the frame for its `position: fixed` children (see the view tabs).
- Keyframes from older files are redrawn in `motion.css`, which loads last, so reduced motion keeps their fade and drops their travel.
- A dialog's own `close` event can arrive after the page has moved on: archiving a task from its drawer has to clear the open task straight away, or Undo reopens the drawer.
- `scale` and `transform` combine, so a press dip never undoes a component's own transform; `transform: scale()` would replace it.

---

## Colours for an app: grounds that separate, colours that read

Built 2026-12-16 for Cockpit, after Rami found its dark mode "literally unusable, too dark, colors dont go along with dark mode" and its light mode nice but able to be "much nicer by using maybe other shades of white". Layout and elements stayed exactly as they were; only colours changed. The pages were measured first (WCAG contrast for every text colour and project colour on every ground), then three dark and three light directions were mocked over his own pages to choose from. Code in `~/repos/cockpit`; it shipped as Cockpit PR #30.

![Cockpit after the pass: in light, Home and a task's date menu on a soft grey canvas with white cards and a white menu; in dark, a project's board and the same date menu on charcoal, with cards and menus clearly lighter than the page](img/colour-pass-built.webp)

<img src="img/colour-pass-phones.webp" alt="the same on a phone: Home and a project's list in light, then in dark" width="620">

### What was wrong

- **Dark was too dark to tell apart.** Page #0c0c0c, cards #151515, menus #1d1d1d: each step 1.07–1.08 : 1, the sidebar 1.03 : 1 from the page, hairlines 1.3 : 1. On a laptop screen they were one black, so cards, the drawer and dropdowns had no edges, and shadows can't show on near-black.
- **Dark's colours didn't go together.** Sage is a pale pastel (OKLCH lightness 0.84, chroma 0.07); the eleven project colours were light mode's (lightness 0.62–0.69, chroma 0.11–0.18), so they glowed on black beside it. White text at 16.7 : 1 glared, and red, green and amber were neon.
- **Light used pale colours as text.** Tile letters in a project's raw colour: amber 1.8 : 1, pink 2.1, green 2.2. The deep text shades passed on white but not on the grey cards where most text sits, and lightness ran from 0.43 (violet, almost navy) to 0.76 (amber), so some projects shouted and others faded.
- **Light's menus were darker than the cards** they open over, so they looked sunken, and the whites were one flat cold grey.

### Dark: three grounds

![four takes on the same board in dark: Now (near-black), A Charcoal with the clear colours (chosen), B Slate, a faint blue-grey, C Layered, a deeper page with clearly lighter cards](img/colour-pass-dark-options.webp)

- _A · Charcoal_: true neutral greys lifted off black: page #1b1b1b, cards #232323, menus #2e2e2e, sidebar #171717. **Chosen**, with the clear project colours.
- _B · Slate_: the same lift with a faint cool blue-grey (#1a1d22, #22262c, #2c3138). Calm, but no longer neutral.
- _C · Layered_: a deeper page (#131313) with clearly lighter cards (#1f1f1f) and menus (#2b2b2b); closest to the old darkness.

### Light: three shades of white

![four takes on the same board in light: Now (white page, grey cards), A Warm paper, B Cool white, C Grey canvas with white cards (chosen)](img/colour-pass-light-options.webp)

- _A · Warm paper_: off-white page #fbfaf8, warm grey cards #f4f2ee, white menus.
- _B · Cool white_: white page, cool-grey cards #f4f6f9, white menus.
- _C · Grey canvas_: a neutral grey page #f1f1f1 and sidebar #ebebeb, white cards with a faint shadow, white menus; board columns are grey wells holding white cards. **Chosen.**

He picked the neutral option in both themes over the tinted ones, keeping the earlier rule that an app's greys are true neutrals (the site's are tinted green, which made other colours hard to place).

### Project colours: one lightness per theme

![the twelve project colours before and after, as a tile, a filled tile, a dot and a name, in light and dark](img/colour-pass-palettes.webp)

**What it is.** Twelve hues (sage, blue, orange, green, amber, pink, violet, red, teal, magenta, brown, grey), each with two shades per theme: the colour itself for dots, tints and edges, and a `-deep` shade for text and for a filled tile with white or dark text on it. In dark both are the same: OKLCH lightness 0.74, chroma 0.135, the "clear" set (a softer, paler set at 0.78 / 0.105 was shown too; it was calmer, but pink and magenta, orange and red came too close). In light the colour sits at lightness 0.64 and its text shade at 0.50. Brown sits darker and greyer in dark so it stays apart from orange and amber; sage's text shade stays the identity's (#b7d3a8 in dark, #4e6f42 in light).

**Why it works.** At one lightness, no colour shouts or fades, so a sidebar of twelve projects reads as one set, and the colours stay about as easy to tell apart as before (the closest pair is 6.1 ΔE in dark, against 6.6 for the old set). The same hues in both themes mean a project is the same colour in light and dark (teal used to shift).

### How it is built

`app/styles/tokens.css` holds both themes, plus a copy of light under `prefers-color-scheme` for "match the system" (checked to be identical). Besides page, surface, raised and sunk, five role tokens let one rule serve both themes:

| Token                    | Dark              | Light                  | Use                                     |
| ------------------------ | ----------------- | ---------------------- | --------------------------------------- |
| `--side`                 | #171717           | #ebebeb                | the sidebar's ground                    |
| `--well` / `--well-card` | #232323 / #1b1b1b | #e8e8e8 / #ffffff      | a board column and the cards in it      |
| `--card-shadow`          | none              | a 1–2 px shadow at 5 % | cards resting on the canvas             |
| `--pop-ring`             | white at 17 %     | the hairline           | the ring around menus and lifted things |

A project's colour is set on an element with `accentVars(n)` (`lib/project-look.ts`), which gives `--accent`, `--accent-deep` and its rgb. Text in a project's colour always uses `--accent-deep`: tiles, search icons, idea labels, calendar arrows, meeting labels; a filled tile is `--accent-deep` with `--on-accent` text. Inside a project its colour replaces sage as the accent (Cockpit PR #28). The month and week grids are cards too, with their event tints mixed against the card.

**Contrast, measured.** Every text colour (ink, its two lighter steps, sage, ok, danger, warn, teal, violet) is 4.5 : 1 or better on every ground in both themes; project text shades 5 : 1 or better; the tick's outline 3 : 1 (it went from 26 % to 40 % ink). A button that can't be pressed yet is a plain sunk grey, not a faded accent, which read as broken.

**Motion.** Unchanged, except that the send button now eases between grey and its colour, as it used to fade.

**On a phone.** The same tokens; the browser's bar takes the page's ground (`themeColor`).

**Also good for.** Any app with user-chosen colours on light and dark grounds: calendars, labels, folders, charts with categories. The checks carry over as they are: measure grounds against each other, not only text against grounds.

**Watch out for.**

- Near-black grounds can't show shadows or small steps between surfaces; lift the page off black and let cards and menus be lighter than it.
- A colour tuned on white often fails on the grey card it actually sits on: measure text on every ground it appears on.
- Don't reuse light mode's saturated mid-tones in dark; raise their lightness and lower their saturation, and check that neighbours stay apart.
- When the page becomes darker than its cards, anything that used the page colour _inside_ a card (chips, a board's cards, a calendar grid, an event's ring) needs a second look.

---

## Cursor looks for an app: Halo, Glide, Lock-on

Built 2026-12-18 for Cockpit, after Rami asked for "a better and nicer cursor" than the quieter lock-on. Instead of replacing one cursor with another, the cursor became a choice in Settings → Cursor, with four looks on one engine, so none of them is thrown away. Halo is the default. Code in `~/repos/cockpit` (`components/cursor.tsx`, `lib/cursor-look.ts`, the cursor rules in `app/styles/motion.css`); it shipped as Cockpit PR #40.

![The three drawn looks in light and dark, inside a red project. Halo: a dark point in a thin grey ring at rest; over the Board tab the ring becomes a red rounded rectangle hugging the tab with a faint red tint, deeper while pressed; over a task's tick it hugs the tick. Glide: a grey disc at rest that becomes a soft red highlight in the tab's shape. Lock-on: four corner brackets that frame the tab, with a dot](img/cockpit-cursor-looks.webp)

### Halo (the default)

**Idea.** A small neutral point exactly on the pointer, inside a thin ring that moves with it, not behind it. Over a button, a tab, a pill or a tick, the ring takes that thing's shape, its corners included, and tints it in the colour of where it is: the project's own colour inside a project.

**Why it works.** It feels exact because at rest nothing trails the pointer, and alive because the ring flows into each target. Taking the button's own corners makes it look like part of the interface rather than an overlay. A neutral ring at rest never clashes with a project's colour.

**Anatomy.** A 26 px ring, 1.5 px at 34% ink, around a 6 px ink point with a rim of the page's ground. Over a target the ring pads it by 4 px, takes the target's `border-radius` plus the padding (capped at a pill), turns to the target's colour and fills at 10%. A press tightens it by 2 px and fills at 20%.

**Motion.** It animates centre, width, height and radius together on a critically damped spring (ω 24 onto a target, 38 back to the pointer). Once it has caught up with the pointer, it rides it exactly. Over a target it leans toward the pointer by 7% of the distance, at most 3 px, so it is plainly following the hand.

### Glide

As on an iPad: a soft 20 px disc at 30% ink is the pointer, with no point inside. Over a button it becomes that button's highlight, a 16% fill in the project's colour, 26% while pressed, with the same lean. It suits touch-first or playful interfaces, and anyone who likes the pointer to disappear into the thing it points at.

### Lock-on and the system cursor

The lock-on is the quieter lock-on above, unchanged apart from its dot: neutral at rest and in the target's colour over one, never sage inside a coloured project. The system cursor draws nothing, for long sessions or anyone who prefers their computer's own.

### What every look shares

- Over a text field only the system's text cursor shows. Before, the dot sat on top of it.
- Wide or tall things (rows, cards, a subtask's line) are never framed; they have their own hover. `data-lock="none"` opts anything out.
- A tag only for what a hover can't say: External, Download, Email, or a name set with `data-lock`.
- Idle when still: measured headless, zero animation frames once the pointer stops.
- In the top layer, raised whenever a dialog or popover opens. Fine pointers only; reduced motion snaps.
- The old on/off cookie still reads: on is Halo, off is the system cursor.

**Also good for.** Halo works in any desktop app in the house identity where buttons have varied shapes: it flatters pills and rounded squares alike. Lock-on suits a site's spectacle better than a daily tool.

**Watch out for.**

- Take the radius from the target, not a constant, or the ring cuts across a pill's ends. Cap it at half the height.
- A cursor that trails at rest feels laggy in a tool. Ease only between the pointer and a target, then ride the pointer exactly.
- A cursor layer can't draw under the page, so its fill tints the button's text. Keep the fill faint, around 10–16%.

## Decluttering patterns

From the same day's pass over the projects section, which felt overwhelming.

**One lens for every picture.** Project pictures came from a dozen cameras: a blue workbench, a red thermal frame, white plots, a yellow app screen. They now rest as one duotone, black to Sage, and come back to colour while pointed at, focused or playing (on touch, while the card crosses the middle of the screen). Pictures on white sit on the page's dark instead of a white frame. Drawn scenes already in Sage are left alone. CSS only: `grayscale` + `contrast` + `brightness` on the image, a Sage layer with `mix-blend-mode: multiply` over it, removed on hover. In `src/components/vneo/vneo.css` ("One lens for every picture"). Works for any grid of mixed imagery: a blog index, a team page, a shop.

![one lens: the home grid](img/one-lens-home-grid.webp)

![one lens: all projects](img/one-lens-projects.webp)

**Show six, link to all.** The home page shows the six most important projects in a fixed bento; everything else is on the projects page behind one "View all projects (19)" button.

**Bench, don't delete.** Tiles taken off the home grid keep their settings with `home: false`; roles off the board keep their records with `keep: false`. Bringing one back is a one-line change.

**A card says two things.** Name and one sentence. Category labels and result pills move to the project's own page.

**Don't say it twice.** A section that repeated another ("More of the work" repeated All projects) goes. Community work lives in the community section and gets one line elsewhere.

**The second pass (2026-11-27)** took the home page from 12.3 to 9.7 screens on a laptop, and from 10.4 to 8.7 on a phone. Rami picked all four changes after comparing them in place (see _Before and after in place_ below):

- _A row of facts that the sections already say goes._ The at-a-glance row (Now, 4×, 2025, Mentor) repeated the experience section and had gone stale. Its one fact found nowhere else (valedictorian, RHU 2025, 4.0/4.0) became a single line under the hero's title.
- _One card format._ Selected projects lost its bento of mixed shapes (picture on top, picture beside, tall) for an even three-by-two grid. Every card is picture, name and one sentence, with one way to all projects (the button under the grid).
- _A section does one job._ Community was doing two: projects built for people, and the rooms where work is shared. It keeps only the second, as "Shared in _person_.": the talk, INJAZ, the workshops and Space Apps. The projects live in the projects and experience sections, and the writing row left too.
- _Tell the idea once._ Two sections told sense, decide, act: three real machines, then a simulated 3D quad. The simulation went. That is one less 3D scene for slow laptops, and the page ends on the community and the sign-off.

The benched pieces stay in the code: `glance.tsx`, `loop.tsx` (with `gl/quad.tsx`), and the community's `built` scenes in `src/content/vneo/site.ts`.

---

## Ways of working

**Let him decide by looking.** In development only, a picker on the real section: Keep/Drop on every item, a title switch where a title is undecided, a dock that counts the picks and copies them as plain text to paste back. Picks persist in `localStorage`; the shipped page never contains the picker (`process.env.NODE_ENV` guards it, and the bundler drops it). See the dock in `experience.tsx`.

**See production in development.** `?live` on the home page drops the picker and every dropped item, so the dev server shows exactly what will ship.

**Variants in place.** Build each option as its own component with the same props; a development-only switch (`?exp=v2`) swaps them on the real page, in context, between the real neighbours. Production imports only the chosen one: dynamic imports inside a `NODE_ENV === 'development'` branch never reach the production bundle (check with a build and a search of `.next/static`).

**Build options in parallel safely.** When several people or agents build variants at once, give each one its own files and its own temporary development-only route (`/lab/...`), so a half-finished variant cannot break the page the others are checking. Wire the shared switch only after all of them are done, then delete the temporary routes.

**Before and after in place.** For changes to sections that already exist, one development-only panel in the corner flips each proposal between "old" (the page as it is) and "new". There is a switch per change, plus "All old" and "All new". Clicking a change's name scrolls to it. Picks persist in `localStorage` and in the address (`?old=cards,loop`), and the panel folds to a pill on phones. Each changed spot reads its side with a small hook (`useChoice('cards')`) or wraps both sides (`<Choose old={…} neu={…} />`); production renders "new". Once picked, the losing sides and the panel are deleted. Used for the second declutter pass; recover it with `git show fac3d6a:src/components/vneo/compare.tsx`.

**Unsettled facts wait in review.** A record in `review` renders in development and in a preview built with `AUTHORITY_INCLUDE_REVIEW=1`, never in production; `hold` never renders. New roles, titles or dates go in as `review` until confirmed.

**Check in a real browser, headless.** Chrome through playwright-core with `--use-angle=swiftshader --enable-unsafe-swiftshader` for WebGL; WebKit for iPhones (Chrome's phone emulation is not enough). Screenshot desktop (1440 × 900) and phone (390 × 844), check `scrollWidth <= clientWidth`, collect page errors, and look at the pictures.

---

## Earlier ideas still in the code

The site went through several complete versions (October 2026) before settling on the current one. Their routes are gone, but much of their code is still in `src/components/v2` … `v7` and `vneo`, and several pieces run on the live site.

| Idea                     | What it is                                                                                                                                                                                   | Code                                                                                                                                                  | Where it runs                            |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Lock-on cursor           | Brackets spring out to frame anything actionable and name the action; the dot disperses into green and magenta when moved fast                                                               | `vneo/cursor.tsx`                                                                                                                                     | every page                               |
| The page as a lens       | Headings and photos fringe in proportion to their distance from the pointer; fast scrolling defocuses; holding the mouse pulls focus                                                         | `vneo/lens.tsx`                                                                                                                                       | every page                               |
| Optic                    | Real chromatic aberration on a photo: drawn twice (magenta, green), screened together, slid apart by `--ca`                                                                                  | `v7/optic.tsx`                                                                                                                                        | scenes, community plates                 |
| Slates                   | Film-slate section openers: scene number scrambles in, rule draws, title rises                                                                                                               | `vneo/slate.tsx`                                                                                                                                      | home sections                            |
| Specimen drone           | The E58 in WebGL over a contour terrain; drag to tilt, a PD loop self-levels it with slight overshoot; motor bars from a quad-X mixer                                                        | `v2/home/specimen.tsx`                                                                                                                                | home hero                                |
| Every arrow is a tracker | A field of arrows, each a one-axis PD tracker turning toward the cursor; presets change the damping                                                                                          | `v2/home/light-field.tsx`                                                                                                                             | in code                                  |
| Thermal drone            | The drone through a thermal camera, heat as a model, tracking the cursor with the same PD law, with a detector box                                                                           | `v3/home/thermal-drone.tsx`                                                                                                                           | in code                                  |
| Flight track             | A curve threads career waypoints and is flown as the page scrolls, a small quad on its leading edge                                                                                          | `v3/home/flight-log.tsx`                                                                                                                              | in code                                  |
| What I build             | One sentence, each phrase lit while pointed at, beside the portrait with the ID lock                                                                                                         | `vneo/build.tsx`                                                                                                                                      | home                                     |
| Timeline scrubber        | The page as a video timeline: chapters, playhead = scroll, timecode, jump to chapter                                                                                                         | `v4/shell/timeline.tsx`                                                                                                                               | in code                                  |
| Ground control           | A single-screen station: procedural terrain drawn as an aeronautical chart, projects as airports, career as an RNAV route; webcam hand steering with no library                              | `v5/ground-control.tsx`, `terrain.ts`, `map-draw.ts`, `sense.ts`                                                                                      | in code                                  |
| Reel shots               | The ARMED showreel's 1920 × 1080 scenes ported as scroll-played shots, scaled with `tan(atan2(100cqw, 1920px))`, holding their last frame                                                    | `v6/shot.tsx`, `v6/armed.ts`                                                                                                                          | case pages, work grid                    |
| Square scenes            | 1200 × 1200 explainer scenes played once at 96 BPM, held, with an ambient loop                                                                                                               | `v7/scene.tsx`                                                                                                                                        | community, work grid                     |
| Three machines, one loop | Sense–decide–act as a block diagram; a pulse runs the loop once per machine in its own footage, then the laps stack into a grid                                                              | `vneo/machines.tsx`                                                                                                                                   | off the home page since 2026-12-22, kept |
| The closing quad         | A 5-inch quad loses a rotor, the fault is caught, it holds its hover on three                                                                                                                | `vneo/quad.tsx`                                                                                                                                       | home                                     |
| The robot pack           | 36 simulated Go2s scanned, tracked, falling into ranks and walking into "RK."                                                                                                                | `vneo/robots.tsx`                                                                                                                                     | robotics topic                           |
| Rā' takes aim            | The emblem acts out sense, decide, act: scan, choose an arc, fly it, become the mark                                                                                                         | `vneo/aim.tsx`                                                                                                                                        | About                                    |
| Through the lens         | Light splits green and magenta through a lens, closes into an achromat, the frame resolves, the tracker head follows                                                                         | `vneo/light.tsx`                                                                                                                                      | light-tracker project                    |
| Sign-off shader          | The contact panel over a Sage dithering shader, warmed in idle time                                                                                                                          | `v2/home/sign-off.tsx`                                                                                                                                | home                                     |
| Preflight intro          | A once-per-visit loading screen: the throttle bar is the real model download, then arm, flip, lens dive, and the name glides onto the page heading; 3D in a Web Worker on an OffscreenCanvas | removed 2026-11-20; recover with `git show 69d2bb7:src/components/v2/intro/intro.tsx` (and `preflight.ts`, `preflight.worker.ts`, `intro.module.css`) | —                                        |

---

## Hard-won lessons

- **A split photograph must load dark.** Two channels on magenta and green grounds, screened together, make a white block until the photograph arrives; put the colour over the photograph instead (`v7-chan::after` in `v7.css`).
- **GSAP slows its clock under load.** On a heavy page (WebGL hero, many shaders) its lag smoothing stretches entrance animations; in headless software rendering they can take several times longer. Judge timing on a real GPU.
- **A hidden browser tab never finishes streaming.** React reveals streamed Suspense sections on an animation frame; a hidden tab gets none, so sections stay in hidden holders. Verify in a visible or headless browser.
- **SVG filters stall frames.** A chromatic "ghost" as an SVG filter dropped frames; a CSS `drop-shadow` pair does the same job on the compositor.
- **Safari miscomputes `tan(atan2(100cqw, 1920px))`** without registered lengths; register `@property --frame-w/--frame-h` on the stage.
- **Scaling many SVG elements about their centre forces `getBBox`.** Animate `r` or opacity instead.
- **Synthetic `pointerenter` fires during scroll.** Check `movementX/Y` before treating it as intent.
- **A server component cannot read a registry exported from a `'use client'` module.** Keep registries in plain modules.
- **`:is()` cannot hold relative selectors.** `:is(> img)` is invalid and drops the whole rule; write `> :is(img, video)`.
- **Long WebGL work belongs off the main thread.** The intro rendered in a Web Worker on an OffscreenCanvas (Safari falls back to the page; GLTFLoader there needs a `new Image()` shim); the hero waited for it before building its own WebGL.
- **A drag is not a click.** Use a movement threshold before letting a pointer-up open or flip anything.
- **A hover on a container lights it for every child.** Cockpit's `.tk-item:hover > .tk-row` lit a task whenever the pointer was on one of its subtasks. Put the hover on the row itself, and give nested rows their own.
- **Give the browser an entrance whole.** A script that writes blur or fringe on every letter of every frame took a weak phone from 59 frames a second to 26. `Element.animate` with opacity and position plays on the graphics chip (`vneo/arrive.ts`). Blur only with a mouse.
- **One import can bring a whole library.** A helper exported beside the 3D scenes put three.js on every page. Keep small helpers in files that import nothing heavy, and look at what a page downloads after a build.
- **Turntables: decode in a worker, one picture at a time.** Decoding thirty-two angles on the page's own thread took that section from 59 frames a second to about 30. `work/turn-draw.ts` draws on an OffscreenCanvas and falls back to the page, and to the still if nothing decodes.
- **Move a lens, don't re-cut it.** An animated `clip-path` repaints the picture at every step. Two nested boxes moved by opposite transforms look the same and repaint nothing.
- **Don't ask where things are while scrolling.** `elementFromPoint` and `getBoundingClientRect` on every scrolled frame force a layout. A few times a second is enough for a cursor.
- **Check that a scroll test scrolls.** A synthetic swipe was ignored and "60 frames a second" was a page standing still. Log how far it got.
- **A colour name is worked out where it is set, not where it is used.** `--paper: var(--ink)` on the page's root keeps the root's ink, so a dark plate inside a light page that only changes `--ink` still gets dark text on it. Set the second name again on the plate.
- **`gsap` as a leftover name passes TypeScript.** Its types declare a global, so a removed import only fails in the browser.
- **WebKit without a phone.** `python3-gi` with WebKit2 4.1 in a `Gtk.OffscreenWindow` opens a page in Safari's engine at 390 px and takes pictures. It has no AVIF and plays no video, and it is not iOS.
