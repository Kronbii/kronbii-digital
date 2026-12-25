/*
 * Draws a turntable's angles on a canvas (turntable.tsx), in a worker where the
 * browser has one to give (turn-worker.ts). The files are kept as they came and
 * only the angle being shown is decoded, at the size it is drawn, so a turn
 * holds one picture in memory instead of thirty-two.
 */

type Canvas = HTMLCanvasElement | OffscreenCanvas

export type TurnMessage =
  | { canvas: OffscreenCanvas; urls: string[]; w: number; h: number }
  | { w: number; h: number }
  | { show: number }
  | { hold: boolean }

export function turner(canvas: Canvas, urls: string[], ready: () => void) {
  const ctx = canvas.getContext('2d') as
    | CanvasRenderingContext2D
    | OffscreenCanvasRenderingContext2D
    | null
  const files: Blob[] = []
  let want = 0
  let drawn = -1
  let busy = false
  let loaded = false
  let gone = false
  let any = false

  const paint = async () => {
    if (busy || !loaded || gone || !ctx) return
    busy = true
    // whatever was asked for last: a fast hand skips the angles in between
    while (want !== drawn && !gone) {
      const n = want
      try {
        const im = await createImageBitmap(files[n])
        const s = Math.min(canvas.width / im.width, canvas.height / im.height)
        const w = im.width * s
        const h = im.height * s
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(im, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
        im.close()
        any = true
      } catch {
        // an angle that cannot be read is skipped; the last one stays
      }
      drawn = n
    }
    busy = false
  }

  let next = 0
  // off screen it stops asking for more, so it never takes the line from what is being looked at
  let held: Promise<void> | null = null
  let release = () => {}
  const fetchAll = async (): Promise<void> => {
    while (next < urls.length && !gone) {
      if (held) await held
      const i = next++
      if (i < urls.length) files[i] = await (await fetch(urls[i])).blob()
    }
  }
  Promise.all([fetchAll(), fetchAll(), fetchAll(), fetchAll()])
    .then(async () => {
      loaded = true
      await paint()
      // nothing could be read: the still stays
      if (!gone && any) ready()
    })
    // no connection for them: the still stays
    .catch(() => {})

  return {
    show(n: number) {
      want = n
      void paint()
    },
    size(w: number, h: number) {
      canvas.width = w
      canvas.height = h
      drawn = -1
      void paint()
    },
    hold(on: boolean) {
      if (on === !!held) return
      if (on) held = new Promise((r) => (release = r))
      else {
        held = null
        release()
      }
    },
    stop() {
      gone = true
      release()
    },
  }
}
