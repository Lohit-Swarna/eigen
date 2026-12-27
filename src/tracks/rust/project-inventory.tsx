import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './project-inventory.out.json'
import S from './project-inventory.snippets.json'

const inside = shows(out)

const model = framesPicture(
  beats(
    { e: { k: 'crate', x: 40, y: 60, value: 'enum Category', kind: 'Stationery · Bags', w: 220, h: 70, size: 16, fill: C.blueSoft }, ...cap('kinds of thing: an enum') },
    { s: { k: 'crate', x: 340, y: 60, value: 'struct Item', kind: 'name · category · price · stock', w: 260, h: 70, size: 16, fill: C.paper3 }, ...cap('a thing on the shelf: a struct') },
    { i: { k: 'crate', x: 200, y: 220, value: 'Gel pen · Stationery · 15 · 200', kind: 'one Item', w: 300, h: 70, size: 14, fill: C.sageSoft }, ...cap('model the data first, then write the logic', C.sage) },
  ),
  'An inventory modelled with an enum and a struct',
)

const sell = framesPicture(
  beats(
    { b: { k: 'crate', x: 60, y: 130, value: 'backpacks · 2 left', kind: 'stock', w: 220, h: 80, size: 16, fill: C.paper }, ...cap('two backpacks in stock') },
    { ok: { k: 'crate', x: 380, y: 60, value: 'Ok(1299)', kind: 'sell(1)', w: 200, h: 60, size: 18, fill: C.sageSoft }, b: { value: 'backpacks · 1 left' }, ...cap('selling one works: Ok with the amount') },
    { er: { k: 'crate', x: 380, y: 200, value: 'Err("only 1 left")', kind: 'sell(5)', w: 200, h: 60, size: 15, fill: C.redSoft }, ...cap('selling five can’t: Err with why, and stock is untouched', C.red) },
  ),
  'A sale that works and one that is refused',
)

const bar = (i: number, cat: string, amt: number, fill: string) => ({ [`r${i}`]: { k: 'rect' as const, x: 200, y: 70 + i * 90, w: amt / 5, h: 50, fill }, [`l${i}`]: { k: 'text' as const, x: 185, y: 102 + i * 90, text: cat, size: 15, anchor: 'end' as const }, [`v${i}`]: { k: 'text' as const, x: 210 + amt / 5, y: 102 + i * 90, text: 'Rs ' + amt, size: 15, mono: true, anchor: 'start' as const } })
const report = framesPicture(
  beats(
    { ...cap('four sales, three categories') },
    { ...bar(0, 'stationery', 330, C.blueSoft), ...bar(1, 'bags', 1299, C.ochreSoft), ...bar(2, 'kitchen', 349, C.sageSoft), ...cap('totalled with a HashMap') },
    { r0: { y: 250 }, l0: { y: 282 }, v0: { y: 282 }, r1: { y: 70 }, l1: { y: 102 }, v1: { y: 102 }, r2: { y: 160 }, l2: { y: 192 }, v2: { y: 192 }, ...cap('sorted, biggest first', C.ink2) },
  ),
  'Sales per category as bars, biggest first',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'sell returns Result<u32, String>. Why not just return u32?',
    options: ['So a failed sale can’t be mistaken for a successful one', 'To make it slower'],
    answer: 0,
    explain: 'The caller must handle Err; a plain number could hide the failure.',
  },
  {
    kind: 'choose',
    prompt: 'sell takes &mut self. Why?',
    options: ['It changes the stock', 'It reads the price'],
    answer: 0,
    explain: 'Methods that change fields need &mut self.',
  },
]

export default function ProjectInventory() {
  return (
    <PictureLesson
      track="rust"
      lesson="project-inventory"
      scenes={[
        {
          title: 'Model the shop',
          say: 'Enums for kinds, structs for things.',
          code: S.model,
          beats: [
            { line: 2, note: 'Categories.' },
            { line: 5, note: 'An item.' },
            { line: 13, note: 'A gel pen.' },
          ],
          picture: model,
          inside: inside('model'),
          insideLabel: 'Output',
        },
        {
          title: 'Sell safely',
          say: 'A method that might fail returns a Result.',
          code: S.sell,
          beats: [
            { line: 14, note: 'Two in stock.' },
            { line: 15, note: 'Sell one: Ok.' },
            { line: 16, note: 'Sell five: Err.' },
          ],
          picture: sell,
          inside: inside('sell'),
          insideLabel: 'Output',
        },
        {
          title: 'The report',
          say: 'A HashMap totals sales per category; sort and print a table.',
          code: S.report,
          beats: [{ line: 4, note: 'Four sales.' }, { line: 7, note: 'Totalled.' }, { line: 12, note: 'Printed, biggest first.' }],
          picture: report,
          inside: inside('report'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 1: { at: 1, q: '1 backpack left. sell(5)?', options: ['Err', 'Ok(6495)'], answer: 0 } }}
      examples={[
        { where: 'A real shop backend', code: 'struct Order { items: Vec<Item>, status: Status }' },
        { where: 'Refusing bad input', code: 'fn sell(&mut self, qty: u32) -> Result<u32, String>' },
        { where: 'A report', code: 'println!("{:<12} {:>5}", cat, amt);' },
      ]}
      lab={{ prompt: 'A shop inventory. Add items, sell some, and print a stock report.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['Model data with enums and structs first.', 'Return Result when something can fail.', 'You can now write a real, safe Rust program.']}
      practice={practice}
    />
  )
}
