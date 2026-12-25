import { turner, type TurnMessage } from './turn-draw'

let turn: ReturnType<typeof turner> | null = null
self.onmessage = ({ data }: MessageEvent<TurnMessage>) => {
  if ('canvas' in data) {
    data.canvas.width = data.w
    data.canvas.height = data.h
    turn = turner(data.canvas, data.urls, () => self.postMessage('ready'))
  } else if ('show' in data) turn?.show(data.show)
  else if ('hold' in data) turn?.hold(data.hold)
  else turn?.size(data.w, data.h)
}
