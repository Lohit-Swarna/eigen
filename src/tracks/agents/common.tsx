import { C } from '../../components/picture/kit'

/** A caption along the bottom of a picture. */
export const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
/** A labelled box. */
export const box = (id: string, x: number, y: number, value: string, kind = '', fill: string = C.paper, w = 150, h = 70, size = 18) => ({
  [id]: { k: 'crate' as const, x, y, value, kind, w, h, size, fill },
})
/** An arrow between two points. */
export const line = (id: string, x1: number, y1: number, x2: number, y2: number, c?: string, dash?: string) => ({ [id]: { k: 'arrow' as const, x1, y1, x2, y2, c, dash } })
/** A word or two on the picture. */
export const word = (id: string, x: number, y: number, text: string, c: string = C.ink2, size = 14) => ({ [id]: { k: 'text' as const, x, y, text, size, c } })
