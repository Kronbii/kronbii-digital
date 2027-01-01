'use client'

import { useEffect, useRef, useState } from 'react'

import { still, whenSeen } from '../arrive'
import { LETTERS, SALAM, type Glyph } from './letters'
import { AT } from './parts'
import './alphabet.css'

/*
 * One hand, as large as a poster, on OmniSign's own page. It signs the word
 * salam when it is first seen, then whatever letter you press. Twelve pictures
 * a second, like the other posters, and always through the open, resting hand.
 */
const T = {
  title: 'The alphabet, signed',
  text: 'Press a letter, and the hand signs it in Lebanese Sign Language. The drawings follow the photos in our dataset.',
  hand: 'A drawn hand that signs the letter you choose.',
  key: 'Sign the letter',
}
/** how a letter is called, where its file name is not its name */
const SAID: Record<string, string> = { hha: 'ḥa', tta: 'ṭa', zza: 'ẓa' }
const WORD = ['sin', 'lam', 'alef', 'mim']
const FW = 1000
const FH = 950
const STEP = 80
/** each sheet is large once it is unpacked: a phone keeps only the last few */
const KEEP = 6
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

/** A letter or a word, as a drawing in em. */
function Ink({ g }: { g: Glyph }) {
  return (
    <svg
      viewBox={`0 0 ${g.w} ${g.h}`}
      style={{ width: `${g.w / 200}em`, height: `${g.h / 200}em` }}
      aria-hidden="true"
      focusable="false"
    >
      <path d={g.d} fill="currentColor" />
    </svg>
  )
}

export function Alphabet() {
  const root = useRef<HTMLElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)
  const ask = useRef<(n: string) => void>(() => {})
  const hint = useRef<(n: string) => void>(() => {})
  // what was asked for, and what the hand is showing
  const [wish, setWish] = useState('')
  const [now, setNow] = useState('')
  useEffect(() => {
    const el = root.current!
    const g = cv.current!.getContext('2d')!
    const got = new Map<string, Promise<HTMLImageElement>>()
    const coming = new Map<string, HTMLImageElement>()
    const pic = (n: string) => {
      const p =
        got.get(n) ??
        new Promise<HTMLImageElement>((ok, no) => {
          const i = new Image()
          coming.set(n, i)
          i.onload = () => {
            coming.delete(n)
            ok(i)
          }
          i.onerror = no
          i.src = `${AT}/${n === 'rest' ? n : `l-${n}`}.webp`
        })
      got.delete(n)
      got.set(n, p)
      for (const k of got.keys()) {
        if (got.size <= KEEP) break
        if (k !== 'rest') got.delete(k)
      }
      return p
    }
    /** nobody waits for the letters that were passed over */
    const drop = (...but: string[]) => {
      for (const [k, i] of coming) {
        if (k === 'rest' || but.includes(k)) continue
        coming.delete(k)
        got.delete(k)
        i.src = ''
      }
    }
    const show = async (n: string, f: number) => {
      const i = await pic(n)
      g.clearRect(0, 0, FW, FH)
      g.drawImage(i, n === 'rest' ? 0 : f * FW, 0, FW, FH, 0, 0, FW, FH)
    }
    let at = ''
    let turn = 0
    const calm = still()
    /** lets go of the sign it holds and makes the next one; a newer wish ends it */
    const to = async (n: string) => {
      const me = ++turn
      setWish(n)
      const next = pic(n)
      next.catch(() => {})
      try {
        if (calm) {
          await next
          if (me !== turn) return
          setNow(n)
          return await show(n, 4)
        }
        // the hand opens at once, and waits open if the drawing is on its way
        if (at && at !== n) {
          // the letter goes with the sign that made it
          setNow('')
          for (const f of [3, 1]) {
            if (me !== turn) return
            await show(at, f)
            await wait(STEP)
          }
          if (me !== turn) return
          at = ''
          await show('rest', 0)
          await wait(STEP)
        }
        await next
        for (const f of [0, 1, 2, 3, 4]) {
          if (me !== turn) return
          at = n
          await show(n, f)
          if (f === 2) setNow(n)
          await wait(STEP)
        }
      } catch {
        // the drawing did not arrive; the next press asks for it again
        if (me !== turn) return
        got.delete(n)
        coming.delete(n)
        setWish('')
      }
    }
    let alive = true
    let asked = false
    const near = whenSeen(el, () => void show('rest', 0).catch(() => {}), '80%')
    const spell = async () => {
      await Promise.all(WORD.map(pic)).catch(() => {})
      await wait(400)
      for (const n of WORD) {
        if (!alive || asked) return
        await to(n)
        await wait(850)
      }
      if (!alive || asked) return
      setWish('')
      setNow('salam')
    }
    let last = ''
    ask.current = (n) => {
      asked = true
      last = n
      drop(n)
      void to(n)
    }
    // the letter under the mouse is fetched before it is pressed
    hint.current = (n) => {
      if (asked) drop(last, n)
      pic(n).catch(() => {})
    }
    const stop = whenSeen(
      el,
      () => {
        if (asked) return
        if (calm) void to('sin')
        else void spell()
      },
      '-40%'
    )
    return () => {
      alive = false
      turn++
      near()
      stop()
    }
  }, [])
  return (
    <section ref={root} className="vn-ab" aria-labelledby="alphabet-h">
      <div className="vn-ab-text">
        <h2 id="alphabet-h">{T.title}</h2>
        <p>{T.text}</p>
      </div>
      <div className="vn-ab-print">
        <div className="vn-ab-big" aria-hidden="true">
          {LETTERS.map((l) => (
            <span key={l.name} data-on={l.name === now || undefined}>
              <Ink g={l} />
            </span>
          ))}
          <span className="is-word" data-on={now === 'salam' || undefined}>
            <Ink g={SALAM} />
          </span>
        </div>
        <canvas
          ref={cv}
          width={FW}
          height={FH}
          role="img"
          aria-label={T.hand}
        />
      </div>
      <div className="vn-ab-keys" dir="rtl">
        {LETTERS.map((l) => (
          <button
            key={l.name}
            type="button"
            aria-label={`${T.key} ${SAID[l.name!] ?? l.name}`}
            aria-pressed={l.name === wish}
            onPointerEnter={() => hint.current(l.name!)}
            onClick={() => ask.current(l.name!)}
          >
            <Ink g={l} />
          </button>
        ))}
      </div>
    </section>
  )
}
