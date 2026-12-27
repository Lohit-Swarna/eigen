import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './project-orders.out.json'
import S from './project-orders.snippets.json'

const inside = shows(out)
const model = framesPicture(
  beats(
    { s: { k: 'crate', x: 200, y: 30, value: 'Shop', kind: 'Items map[string]*Item', w: 240, h: 70, size: 18, fill: C.paper3 }, ...cap('the shop holds items by key') },
    { p: { k: 'crate', x: 60, y: 190, value: 'Gel pen · 15 · 200', kind: '"pen"', w: 230, h: 70, size: 15, fill: C.blueSoft }, b: { k: 'crate', x: 350, y: 190, value: 'Backpack · 1299 · 2', kind: '"bag"', w: 230, h: 70, size: 15, fill: C.ochreSoft }, ...cap('pointers, so a sale changes the stored item') },
  ),
  'A shop map of items',
)

const sell = framesPicture(
  beats(
    { b: { k: 'crate', x: 60, y: 130, value: 'Backpack · 2 left', kind: 'stock', w: 220, h: 80, size: 16 }, ...cap('two backpacks') },
    { ok: { k: 'crate', x: 380, y: 60, value: '1299, nil', kind: 'Sell(1)', w: 200, h: 60, size: 18, fill: C.sageSoft }, b: { value: 'Backpack · 1 left' }, ...cap('one sold') },
    { er: { k: 'crate', x: 380, y: 200, value: '0, only 1 left', kind: 'Sell(5)', w: 200, h: 60, size: 16, fill: C.redSoft }, ...cap('five refused, stock untouched', C.red) },
  ),
  'A sale that works and one that is refused',
)

const rush = framesPicture(
  beats(
    { s: { k: 'crate', x: 240, y: 30, value: '100', kind: 'stock', w: 160, h: 80, size: 30, fill: C.blueSoft }, ...cap('a flash sale: 40 buyers at once, 3 each') },
    { m: { k: 'crate', x: 240, y: 170, value: 'mu.Lock()', kind: 'one at a time at the till', w: 160, h: 60, size: 16, fill: C.ochreSoft }, ...cap('a Mutex lets one goroutine change stock at a time') },
    { s: { value: '1', fill: C.sageSoft }, ...cap('33 sales of 3, then too few left. Never below zero', C.sage) },
  ),
  'A flash sale guarded by a lock',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'Why map[string]*Item and not map[string]Item?',
    options: ['So a sale changes the item stored in the map', 'Pointers are faster to type'],
    answer: 0,
    explain: 'With values you’d change a copy and have to store it back.',
  },
  {
    kind: 'choose',
    prompt: 'Without the mutex, 40 goroutines change stock at once. What can happen?',
    options: ['Nothing different', 'Updates get lost and the count is wrong'],
    answer: 1,
    explain: 'That’s a data race. go run -race finds them.',
  },
]

export default function ProjectOrders() {
  return (
    <PictureLesson
      track="go"
      lesson="project-orders"
      scenes={[
        {
          title: 'Model the shop',
          say: 'Structs for items, a map of pointers for the shelf.',
          code: S.model,
          beats: [
            { line: 11, note: 'The shop.' },
            { line: 17, note: 'Items.' },
          ],
          picture: model,
          inside: inside('model'),
          insideLabel: 'Output',
        },
        {
          title: 'Sell safely',
          say: 'Return (amount, error) so a bad sale can’t slip through.',
          code: S.order,
          beats: [
            { line: 20, note: 'Two in stock.' },
            { line: 21, note: 'Sell one.' },
            { line: 22, note: 'Sell five.' },
          ],
          picture: sell,
          inside: inside('order'),
          insideLabel: 'Output',
        },
        {
          title: 'A flash sale',
          say: 'Many goroutines, one Mutex around the stock.',
          code: S.rush,
          beats: [
            { line: 9, note: '100 in stock.' },
            { line: 16, note: 'Lock.' },
            { line: 24, note: '1 left.' },
          ],
          picture: rush,
          inside: inside('rush'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 2: { at: 1, q: '100 in stock, 40 buyers want 3 each. How many left?', options: ['1', '0', '-20'], answer: 0 } }}
      examples={[
        { where: 'An order service', code: 'func (s *Shop) PlaceOrder(o Order) (Receipt, error)' },
        { where: 'Finding races', code: 'go test -race ./...' },
        { where: 'A JSON API', code: 'json.NewEncoder(w).Encode(items)' },
      ]}
      lab={{ prompt: 'A day of sales and a stock report. Add a sale.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['Model with structs and maps.', 'Return errors for bad requests.', 'Guard shared data with a Mutex.']}
      practice={practice}
    />
  )
}
