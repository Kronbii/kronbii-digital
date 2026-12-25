# The Neat trial, 25 December 2026

Rami asked what ramikronbi.com would look like with the neatness and feel of the
Chronos site and the E-Shara site, without copying their buttons or parts. This
is what I measured, what I built, and what is left to decide.

![The experience section before and after](../../img/neat-trial/before-after.webp)

## Where it stands

Rami looked at it on 25 December and dropped it: the site keeps its live look.
The trial is kept here, whole, for the next thing that should feel orderly.

- `neat.css`: all of it, one sheet of overrides that applies only under
  `<html data-feel="neat">`. It edits no other stylesheet.
- `feel.tsx`: the switch (Neat / Live look) and the script that sets the
  attribute before the page paints.
- `layout.patch`: the six lines that put both into `src/app/(site)/layout.tsx`,
  in development only.

**To bring it back:** copy `neat.css` and `feel.tsx` into `src/components/vneo/`,
apply `layout.patch`, and run the dev server. It was written against the site
as it was at release 3.0.0, so check each section if the markup has moved on.

## What makes their sites feel neat

Measured on the live pages at 1440 px wide, the same script on all three sites.

|                                  | Home page, live                             | Chronos pages            | E-Shara pages            | Home page, trial         |
| -------------------------------- | ------------------------------------------- | ------------------------ | ------------------------ | ------------------------ |
| Text sizes on a page             | 27                                          | 13 to 15                 | 11 to 12                 | 11                       |
| Size of reading text             | 15 to 16.5 px, in four near-identical sizes | 17 px                    | 18 px                    | 18 px                    |
| Space round a section            | four different amounts, above only          | the same above and below | the same above and below | the same above and below |
| Layers that fade, blur or fringe | 26                                          | 2                        | 0                        | 17                       |

The 17 left in the trial are the logos (drawn through a mask), the lens, the
resting tone of the project cards and the contact card's texture. The nine that
went are the photographs fading into the page and the blur as words arrive.

Beyond the numbers:

1. **Two tracks.** On both sites every section hangs from the same two lines:
   words on the left, the picture or the detail on the right. The live home page
   lays each job out differently (picture right, object centre, picture left,
   three pictures).
2. **Flat grounds.** Sections are told apart by a flat change of tone, never by
   a fade or a glow.
3. **Crisp frames.** A picture has an edge and one corner radius.
4. **Rows.** Facts sit in rows divided by hairlines.
5. **Plain labels.** A label is a word. Mine read "SC 03 Experience", a leftover
   from the film-slate design.

The inner pages were already close: 9 to 13 sizes, two tracks, 18 px text. Their
one gap was line length, about 85 to 105 characters where Chronos and E-Shara
keep 70 to 80.

## What the trial changes

- **Where I work:** all four jobs on one template. Logo, name, role, the
  statement and its line on the left; the picture in a frame on the right.
  Names go from 158 px to 72 px.
- **Community and awards:** the same two tracks. The Space Apps hall and the
  trophy photograph sit in frames instead of fading into the page.
- **Sections:** equal space above and below, grounds that alternate, labels as
  plain words, headings one size.
- **Type:** seven sizes for everything under the first screen; reading text is
  18 px; nothing under 13 px. Dates, credits and tags use the controls' face
  instead of the monospace.
- **Stillness:** no colour fringe on pictures or type, no blur as words arrive.
- **Contact card:** on the page's column, with its type on the same scale.
- **Every page:** a line of running text stops at about 72 characters.

## What it keeps

The first screen, olive, the light and dark looks, the buttons, the sentence
with its stroke, the italic word in each heading, the project cards, and the
fonts.

## What you give up

- The huge names in the experience section.
- Photographs melting into the page.
- The colour fringe, everywhere under the first screen.

## Checked

- Home page at 390, 768, 1100 and 1440 px, dark and light: nothing spills, the
  layout holds.
- About, a project, a field page and a guide at 1440 px.
- Not checked: Safari or a real phone; the other inner pages one by one.

## If it is ever adopted

1. Fold `neat.css` into the real stylesheets and delete the fade and fringe
   code it replaces (the trial overrides it, so both would be loaded).
2. Give the page headers of the inner pages the same label and spacing.
3. Decide on the fringe: off everywhere, or kept on the first screen only.
4. Then the usual: build, tests, pull request.
