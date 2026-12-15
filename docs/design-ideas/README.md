# Design ideas and UI reference

A library of interface ideas built for ramikronbi.com, kept so they can be reused: on this site, in Rami's apps, and in any project that uses this repository as its design reference. Nothing here is thrown away when a different option is picked; an idea that loses one round is often the right answer somewhere else.

Each idea says what it is, why it works, how it is put together, how it moves, what it does on a phone and under reduced motion, what it is built with, where its code lives, what else it could be used for, and what to watch out for.

- **House style** — the rules every idea follows
- **Experience section, five takes** (November 2026) — v1 strips, v2 radar, v3 index, v4 passes, v5 departures; v3 is the live one, the other four are kept for other sections
- **The first screen, eight takes** (November 2026) — v1 drone, v2 cedars, v3 contact sheet, v4 sentence, v5 specimen; then v6 cedars open, v7 cedars matched, v8 cedars specimen, each paired with the section under it; v6 is the hero
- **GitHub profile header, six rounds** (December 2026) — 44 still headers for the profile README: portraits, type, optics, diagrams, maps and constellations; the emblem island is live
- **Controls: a project's colour and icon** (December 2026) — twelve swatches and a searchable icon grid, opened from the thing it changes
- **Decluttering patterns** — quieter pages without losing anything
- **Ways of working** — how to explore options and let Rami decide by looking
- **Earlier ideas still in the code** — a catalogue from the site's previous versions
- **Hard-won lessons** — technical traps already paid for once

---

## House style

These hold for every idea below. Change the paradigm, the layout and the interaction freely; keep these.

**Identity.** Sage on near-black, carried by chromatic aberration (green out, magenta in), Rami's favourite natural phenomenon. The aberration is the signature: headings fringe through the page lens, things come into focus out of a green/magenta fringe, a fast pointer disperses into the two colours.

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0b0d0c` | page |
| `--surface` / `--raised` / `--sunk` | `#121614` / `#191e1b` / `#070908` | panels, raised controls, wells |
| `--ink`, `--ink2`, `--ink3` | `#eef1ec` at 100 / 74 / 52 % | text, secondary, tertiary |
| `--hair`, `--hair2` | ink at 12 / 22 % | rules and outlines |
| `--sage`, `--sage2`, `--sage-ink` | `#b7d3a8`, `#d0e6c4`, `#10180d` | the brand, its light tint, text on sage |
| `--fr-g`, `--fr-m` | `166, 230, 143` / `224, 143, 208` (rgb) | the green and magenta fringe |

Light theme (apps): brand `#4d6b40` on `#f4f4ef`. Tokens live in `src/components/v7/v7.css`; palettes in `src/content/v3/palettes.ts`.

**Type.** Bricolage Grotesque for display and interface (it has an optical-size axis: big type tightens), Newsreader italic for one human word in a title and for annotations (a pencil note, a caption), Spline Sans Mono for data (dates, callsigns, readouts). A section title sets its one human word in the serif: "Selected *projects*.", "Flight *log*."

**Tempo.** 96 BPM: one beat is 0.625 s, one bar 2.5 s (`src/components/v7/tempo.ts`). Calm, under 128 BPM. Motion is a focus pull: out of blur and fringe, into a sharp image (`focusIn`). One orchestrated moment when a section first comes into view, then only motion that answers the visitor (opening, selecting, dragging). No pinned or sticky scroll sections: Rami dislikes being held by the page. The site is a normal scrolling page; play and spectacle live inside it, never instead of it.

**Reading.** Built for a skimming, non-technical visitor who must see within seconds who Rami is, where he works now and what he has done. Importance first, detail one click away. First person, plain and specific, sentence case. Only real facts: no invented dates, numbers, quotes or claims. No audit language on rendered pages ("verified", "evidence", "registry", "source of truth").

**Floor.** Keyboard reachable with visible focus; screen-reader labels for anything graphic (graphics that repeat text can be `aria-hidden`); `prefers-reduced-motion` gets the finished state; perfect at 390 px and 1440 px with no horizontal page overflow; touch gets its own behaviour (no hover-only information).

**Shared parts to reuse**, all in `src/components/vneo/` unless noted:
- `slate.tsx` — the section opener: "SC 03 Experience", a rule that draws across, the title rising word by word.
- `cursor.tsx` — the lock-on cursor: brackets frame anything actionable and a tag names the action; set `data-lock="Flip"` on an element to name it yourself.
- `lens.tsx` — the page as one lens: display type and images fringe by distance from the pointer; opt in with `data-lens`.
- `src/components/v7/tempo.ts` — `B` (one beat), `focusIn`, `focusOut`, and the `fx` class that fringes text through `--ca`.
- `src/components/v7/optic.tsx` — real chromatic aberration for photographs, without SVG filters.

**Apps are plainer.** In a tool someone uses daily, being easy to understand beats the site's flourishes: plain section names, few controls, a search box and one or two dropdowns per list. The identity (mark, fringe, lens on headings, pill buttons, serif empty states, lock-on cursor) goes on top of a simple layout. Reference: `~/repos/research-leads-dashboard`.

---

## Experience section, five takes

Built 2026-11-20 for the home page's experience section, from one data set: every role as a record with a callsign, organization, role, dates, a one-line note, more detail, collaborators, and the projects and writing it led to (`src/content/vneo/experience.ts`, resolved in `experience-board.ts`). The same data drives all five, so they can be swapped and combined.

The home page renders v3 (`src/app/(site)/page.tsx`). The other four stay in the code, unused, with the same props; to see one, render it in v3's place in development. The development switch that compared them in place (`?exp=` and a corner toolbar) was removed when v3 shipped; the pattern is under *Ways of working*.

**Where they stand (2026-11-27).** Rami picked **v3 (index)** for the experience section, after a shortlist of v2 and v3. **v1, v2, v4 and v5** are in the backlog: not for experience, but kept, code and all, for another section where they fit better (each says where under *Status*).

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

**The idea.** A terminal's split-flap departures board. Time (start year), flight (callsign), destination (organization), role and status. Current roles read "AIRBORNE" in lit Sage; past ones "LANDED 2026". The section title becomes "*Departures.*"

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

## The first screen, eight takes

Built 2026-11-27. Rami felt the hero (his name beside a 3D drone) made him look like one niche: "I'm more than a niche, I am Rami". All of them keep his name as the headline, in the same type, with the title, the valedictorian line, the three buttons and "Beirut · Lebanon". They differ in what stands beside the name. Rami compared them in place with a development-only switch (`?hero=…` and a corner toolbar, deleted once he picked). **v6, "Cedars, open", is the hero** (`src/components/vneo/hero.tsx`). The others stay in the code, unused: `hero-v2.tsx` … `hero-v8.tsx`, and the drone as `hero-drone.tsx`.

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

**The idea.** No frame: the cedars open up the whole hero. The photograph bleeds in from the right and fades into the page toward the name; he stands whole at the lower right with the ID lock on him, and the name sits over the shade of the big trunk. The photo arrives with one slow "breath", like a camera finding focus: the canopy sharpens first, then him. **Phone:** the cedars fill the screen behind the name, with the lock and the patch callouts on him. It is the strongest of the set on a phone. **Code.** `src/components/vneo/hero.tsx`, `hero.css` (the hero since 2026-11-27).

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

**Live: the emblem island** (round 6, A), drawn by `island.py` in the README repo with a phone version. **Nothing else was thrown away.** The scripts that draw every option are in `tools/readme-headers/` (see *Rebuilding* below), and the old ASCII card is still generated daily by the README's workflow, so it can come back with one README block.

**What Rami said, in short.** He loved the portraits at first, then asked for no more variations with his photo. Arbitrary choices get questioned: "why emphasis on K?", "why a lens? why not something more relevant?". Every motif should come from his own work. Too-literal national symbols are out: the cedar felt like "omg I'm Lebanese". The contour map he called "amazing … I might choose it even if it's not relevant", and the emblem constellation "the nicest of all". The live header combines the two.

### Round 1 · First takes (rejected: "something elegant and creative and aesthetic")

- **Portrait card**: the Sage portrait beside the name. ![r1-portrait-card](img/readme-header-r1-portrait-card.webp)
- **Name plate**: the emblem and type only. ![r1-name-plate](img/readme-header-r1-name-plate.webp)
- **Photo banner**: the 16:9 portrait as a strip, name on the green. ![r1-photo-banner](img/readme-header-r1-photo-banner.webp)
- **Plain text**: a markdown heading and text links (no image; `v4_page.py`, `text_header`).

Code: `readme_v4.py` (`header_portrait`, `header_plate`, `header_banner`). The same round settled the sections: *Where I work* as one row per place with two lines under it (live, `parts.py` `work_svg`), with the older full cards kept as `work_card_svg`; *What I build* as natural-colour photo cards (live, `cards.py`), with a Sage-duotone version (`readme_v4.py`, `build_card(…, 'duo')`) and a plain list.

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
- **Rover route**: A* across the hill, around the steep ground. ![r5-rover-route](img/readme-header-r5-rover-route.webp)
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

## Decluttering patterns

From the same day's pass over the projects section, which felt overwhelming.

**One lens for every picture.** Project pictures came from a dozen cameras: a blue workbench, a red thermal frame, white plots, a yellow app screen. They now rest as one duotone, black to Sage, and come back to colour while pointed at, focused or playing (on touch, while the card crosses the middle of the screen). Pictures on white sit on the page's dark instead of a white frame. Drawn scenes already in Sage are left alone. CSS only: `grayscale` + `contrast` + `brightness` on the image, a Sage layer with `mix-blend-mode: multiply` over it, removed on hover. In `src/components/vneo/vneo.css` ("One lens for every picture"). Works for any grid of mixed imagery: a blog index, a team page, a shop.

![one lens: the home grid](img/one-lens-home-grid.webp)

![one lens: all projects](img/one-lens-projects.webp)

**Show six, link to all.** The home page shows the six most important projects in a fixed bento; everything else is on the projects page behind one "View all projects (19)" button.

**Bench, don't delete.** Tiles taken off the home grid keep their settings with `home: false`; roles off the board keep their records with `keep: false`. Bringing one back is a one-line change.

**A card says two things.** Name and one sentence. Category labels and result pills move to the project's own page.

**Don't say it twice.** A section that repeated another ("More of the work" repeated All projects) goes. Community work lives in the community section and gets one line elsewhere.

**The second pass (2026-11-27)** took the home page from 12.3 to 9.7 screens on a laptop, and from 10.4 to 8.7 on a phone. Rami picked all four changes after comparing them in place (see *Before and after in place* below):
- *A row of facts that the sections already say goes.* The at-a-glance row (Now, 4×, 2025, Mentor) repeated the experience section and had gone stale. Its one fact found nowhere else (valedictorian, RHU 2025, 4.0/4.0) became a single line under the hero's title.
- *One card format.* Selected projects lost its bento of mixed shapes (picture on top, picture beside, tall) for an even three-by-two grid. Every card is picture, name and one sentence, with one way to all projects (the button under the grid).
- *A section does one job.* Community was doing two: projects built for people, and the rooms where work is shared. It keeps only the second, as "Shared in *person*.": the talk, INJAZ, the workshops and Space Apps. The projects live in the projects and experience sections, and the writing row left too.
- *Tell the idea once.* Two sections told sense, decide, act: three real machines, then a simulated 3D quad. The simulation went. That is one less 3D scene for slow laptops, and the page ends on the community and the sign-off.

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

| Idea | What it is | Code | Where it runs |
| --- | --- | --- | --- |
| Lock-on cursor | Brackets spring out to frame anything actionable and name the action; the dot disperses into green and magenta when moved fast | `vneo/cursor.tsx` | every page |
| The page as a lens | Headings and photos fringe in proportion to their distance from the pointer; fast scrolling defocuses; holding the mouse pulls focus | `vneo/lens.tsx` | every page |
| Optic | Real chromatic aberration on a photo: drawn twice (magenta, green), screened together, slid apart by `--ca` | `v7/optic.tsx` | scenes, community plates |
| Slates | Film-slate section openers: scene number scrambles in, rule draws, title rises | `vneo/slate.tsx` | home sections |
| Specimen drone | The E58 in WebGL over a contour terrain; drag to tilt, a PD loop self-levels it with slight overshoot; motor bars from a quad-X mixer | `v2/home/specimen.tsx` | home hero |
| Every arrow is a tracker | A field of arrows, each a one-axis PD tracker turning toward the cursor; presets change the damping | `v2/home/light-field.tsx` | in code |
| Thermal drone | The drone through a thermal camera, heat as a model, tracking the cursor with the same PD law, with a detector box | `v3/home/thermal-drone.tsx` | in code |
| Flight track | A curve threads career waypoints and is flown as the page scrolls, a small quad on its leading edge | `v3/home/flight-log.tsx` | in code |
| What I build | One sentence, each phrase lit while pointed at, beside the portrait with the ID lock | `vneo/build.tsx` | home |
| Timeline scrubber | The page as a video timeline: chapters, playhead = scroll, timecode, jump to chapter | `v4/shell/timeline.tsx` | in code |
| Ground control | A single-screen station: procedural terrain drawn as an aeronautical chart, projects as airports, career as an RNAV route; webcam hand steering with no library | `v5/ground-control.tsx`, `terrain.ts`, `map-draw.ts`, `sense.ts` | in code |
| Reel shots | The ARMED showreel's 1920 × 1080 scenes ported as scroll-played shots, scaled with `tan(atan2(100cqw, 1920px))`, holding their last frame | `v6/shot.tsx`, `v6/armed.ts` | case pages, work grid |
| Square scenes | 1200 × 1200 explainer scenes played once at 96 BPM, held, with an ambient loop | `v7/scene.tsx` | community, work grid |
| Three machines, one loop | Sense–decide–act as a block diagram; a pulse runs the loop once per machine in its own footage, then the laps stack into a grid | `vneo/machines.tsx` | home |
| The closing quad | A 5-inch quad loses a rotor, the fault is caught, it holds its hover on three | `vneo/quad.tsx` | home |
| The robot pack | 36 simulated Go2s scanned, tracked, falling into ranks and walking into "RK." | `vneo/robots.tsx` | robotics topic |
| Rā' takes aim | The emblem acts out sense, decide, act: scan, choose an arc, fly it, become the mark | `vneo/aim.tsx` | About |
| Through the lens | Light splits green and magenta through a lens, closes into an achromat, the frame resolves, the tracker head follows | `vneo/light.tsx` | light-tracker project |
| Sign-off shader | The contact panel over a Sage dithering shader, warmed in idle time | `v2/home/sign-off.tsx` | home |
| Preflight intro | A once-per-visit loading screen: the throttle bar is the real model download, then arm, flip, lens dive, and the name glides onto the page heading; 3D in a Web Worker on an OffscreenCanvas | removed 2026-11-20; recover with `git show 69d2bb7:src/components/v2/intro/intro.tsx` (and `preflight.ts`, `preflight.worker.ts`, `intro.module.css`) | — |

---

## Hard-won lessons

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
