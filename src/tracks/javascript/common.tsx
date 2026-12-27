import { JsLab } from '../../components/js/JsLab'
import { C } from '../../components/picture/kit'

/** The scene's code, running for real, with its console. */
export const runIt = (code: string) => <JsLab initial={code} autorun />
/** A caption along the bottom of a picture. */
export const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
/** A console line in a drawn browser console. */
export const out = (i: number, text: string, c: string = C.ink) => ({ [`out${i}`]: { k: 'text' as const, x: 90, y: 110 + i * 34, text, size: 17, mono: true, anchor: 'start' as const, c } })
