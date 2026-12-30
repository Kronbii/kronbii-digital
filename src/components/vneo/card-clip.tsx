/**
 * A project's footage, over its photograph. Nothing of it is asked for until it
 * is played (playIn), and it shows only when it is really moving: until then,
 * and wherever it cannot play, the photograph stays.
 */
export function CardClip({ src }: { src: string }) {
  return (
    <video
      src={src}
      muted
      loop
      playsInline
      preload="none"
      onPlaying={(e) => (e.currentTarget.dataset.on = '')}
    />
  )
}
