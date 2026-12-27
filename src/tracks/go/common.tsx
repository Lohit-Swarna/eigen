import { Output, type NativeOut } from '../../components/native/NativeRun'
import { C } from '../../components/picture/kit'

/** What the real Go toolchain printed for one snippet, as a terminal. */
export const shows = (out: Record<string, NativeOut>) => (key: string) => <Output out={out[key]} lang="go" />
/** A caption along the bottom of a picture. */
export const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
