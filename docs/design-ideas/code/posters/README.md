# The printed posters

Live since December 2026: one opens each part of the home page (`src/components/vneo/poster.tsx`), and the last one says hello. Rami: "They are magnificent. They are next level of genius. I love them."

They began as flat travel posters (`../posters-flat-and-shadows`), which Rami loved too, until: "can we make them more serious? [...] do you think people would take me seriously? [...] are they too childish?" What looked childish was a rover with cartoon eyes, a pill and an eye on the medals, a crowd of round heads, a toy boat. What stayed: one subject to a poster, large, in a few flat inks, in the site's olive and amber.

**How they are made.** Every subject is a real thing built from distance functions in a fragment shader, lit by one light with true shadows, then printed: `ink()` in `common.glsl` puts the light into nine tones of olive or nine of amber, and between two tones there is a fine spray, as from an airbrush. Nothing of this runs on the site: it is rendered once and saved as WebP, 50 to 250 KB.

| Scene      | What it is                                                                                                                                                                      |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `beirut`   | the rocks at Raouche, a range in snow, a city along the shore; invented shapes, not a survey                                                                                    |
| `night`    | people on a hill with a telescope, and Saturn with the shadows of its rings                                                                                                     |
| `medals`   | trophies turned on a lathe, after the shelf in the university's robotics lab                                                                                                    |
| `workshop` | the landmine rover, built from photographs of it: tracks, two decks, a plywood arm, its stand-in target                                                                         |
| `ahla`     | أهلا at sunset, and its reflection. The word is a picture (`ahla.webp`), lettered with Thmanyah Serif Display, whose licence allows this and does not allow passing the font on |

**To make one:** `./render.sh night 960 540 1 out.png` for a quick look (a second or two); `./all.sh 2 1350 1260 <folder>` for all five, wide and upright, at full size (about five minutes on a graphics card); then `encode.py <folder>`. A new subject needs one new file in `scenes/` with a function `vec3 scene(vec2 p)`.

**Worth knowing:** light from behind and to the side makes a rock read as rock; from the front it turned into a wall with windows. Skip a ray that misses the subject's box, or one poster takes a minute even when small. Extend a scene rather than crop it for a phone: the last argument zooms out and moves it.
