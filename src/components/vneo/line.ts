/*
 * Who goes first on the connection. On slow Wi-Fi everything a page asks for
 * shares the line, so the music and the clips wait here until the pictures
 * near the screen have come in.
 */

/** Within a screen of what is being looked at, and really laid out. */
function near(el: Element) {
  const r = el.getBoundingClientRect()
  return r.width > 0 && r.bottom > -innerHeight && r.top < innerHeight * 2
}

/** The pictures near the screen that are still on their way. */
export const coming = () =>
  [...document.images].filter((i) => !i.complete && near(i))

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** Resolves once no picture near the screen is waiting, or after `most` milliseconds. */
export async function clearLine(most = 20000) {
  const from = performance.now()
  // twice in a row: a scroll can bring the next pictures in between
  for (let calm = 0; calm < 2 && performance.now() - from < most; ) {
    calm = document.readyState !== 'loading' && !coming().length ? calm + 1 : 0
    if (calm < 2) await pause(calm ? 60 : 250)
  }
}

/** The visitor asked their browser to spare their data. */
export const sparing = () =>
  !!(navigator as { connection?: { saveData?: boolean } }).connection?.saveData

/**
 * Brings in the pictures of a list further down, one at a time, while the visitor
 * is still reading above it. Returns how to stop.
 */
export function ahead(list: HTMLElement) {
  let off = false
  const go = async () => {
    for (const i of list.querySelectorAll('img')) {
      await clearLine()
      if (off) return
      i.loading = 'eager'
      if (!i.complete) await i.decode().catch(() => {})
    }
  }
  const t = setTimeout(() => void (sparing() || go()), 1200)
  return () => {
    off = true
    clearTimeout(t)
  }
}

const TRIES = 4

/**
 * A large file in pieces, each asked for only when the pictures near the screen
 * are in. A piece that is lost on the way is asked for again.
 */
export async function inPieces(url: string): Promise<ArrayBuffer> {
  const parts: ArrayBuffer[] = []
  let size = Infinity
  let piece = 128 * 1024
  for (let at = 0, lost = 0; at < size; ) {
    await clearLine()
    const began = performance.now()
    try {
      const r = await fetch(url, {
        headers: { Range: `bytes=${at}-${at + piece - 1}` },
        priority: 'low',
      } as RequestInit)
      // a server that does not cut files sends the whole of it
      if (r.status === 200) return await r.arrayBuffer()
      if (r.status !== 206) throw new Error(String(r.status))
      size = Number(r.headers.get('content-range')?.split('/')[1]) || size
      const b = await r.arrayBuffer()
      if (!b.byteLength) throw new Error('empty')
      parts.push(b)
      at += b.byteLength
      lost = 0
      // a fast line takes bigger ones
      if (performance.now() - began < 350) piece = Math.min(piece * 2, 1 << 20)
    } catch (e) {
      if (++lost >= TRIES) throw e
      await pause(1500 * 2 ** lost)
    }
  }
  return new Blob(parts).arrayBuffer()
}
