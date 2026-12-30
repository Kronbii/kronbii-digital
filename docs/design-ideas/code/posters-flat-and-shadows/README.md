# Flat posters, and shadows that turn into them

Two designs Rami loves that are not on the site (December 2026), as they were on the trial page.

- **Flat travel posters** (`drawings.ts`, `colour.ts`, `poster.tsx`): big shapes in flat colours; `colour.ts` turns any drawing into the site's inks. The printed posters (`../posters`) took their place.
- **Shadows** (`window.tsx`, `window.css`, `scenes.ts`), parked with "let's go with the no shadows option for now". One window's light with a cedar's branch in it, drawn by one WebGL canvas, in four ways: every poster is first the shadow of itself, and the light inside it (its sun, its planet, its lamp) brings its colours as the page scrolls; one sun over the whole page; each job's own shadow behind its words; the first and the third together.

`page.tsx` shows how they were put together; its imports are from the trial page. Two pieces that used elevation data are left out, as that data may not be passed on. The posters' drawings use the class `sw` inside their SVG: do not give a wall the same name.
