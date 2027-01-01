# A hand that can hold any sign, and the people who clap with it

1 January 2027, for OmniSign. The photographs of the alphabet are too small to cut out (a hand is 60 pixels wide); Rami: "the cutouts are not very nice". So the hand is built like the other posters' subjects: distance functions and one light.

- `pose.cjs` holds the signs as angles (how far each finger's three joints bend and lean, a thumb, a turn of the wrist), read off the photographs in `omnisign-lsl-arabic-alphabet-dataset.webp`. All 28 letters, checked on 1 January 2027 before they went live. A changed or new sign is checked again by somebody who signs.
- `hand.glsl` is the flesh. `render.cjs <jobs.json>` draws pictures with a clear ground; `between: [a, b, k]` draws the hand on its way from one sign to another. `jobs.cjs` lists the letters.
- `people.glsl` is somebody seen from behind with one arm going up (`SCENE=people`, jobs in `people-jobs.cjs`); `../scenes/stage.glsl` is the hall they look into, `../scenes/lamp.glsl` the round of light behind the one hand.
- `signer.glsl` with `signer.cjs` is the one on the stage, drawn in one piece from the shoulders to the fingertips, and `signer.py` stands them on the stage's mark. Hands drawn apart and laid over the forearms were tried first: Rami saw at once that they were stuck on.
- `sheets.py` puts the drawings side by side for the site, where they are shown twelve a second.

The people open OmniSign on the main page (`src/components/vneo/signs/`). The one hand is on OmniSign's own page: press a letter and it signs it (`alphabet.tsx`, its pictures from `letters.py`).

What made it stop looking generated (Rami: "not to make it look AI generated"): five flat inks with a cut edge instead of nine with a soft spray, a place and a moment instead of a glow, people who differ (a hood, a scarf, stripes, a watch, sleeves pushed up), arms at different heights, uneven distances, and a sentence instead of two large figures. An earlier crowd of many arms without people looked like "people getting their hands out of the soil".
