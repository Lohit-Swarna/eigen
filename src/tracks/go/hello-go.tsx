import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './hello-go.out.json'
import S from './hello-go.snippets.json'

const inside = shows(out)

const build = framesPicture(
  beats(
    { src: { k: 'crate', x: 30, y: 140, value: 'main.go', kind: 'your text', w: 150, h: 80, size: 18, fill: C.paper }, ...cap('a Go program is a text file') },
    { cmp: { k: 'crate', x: 245, y: 140, value: 'go build', kind: 'checks + translates', w: 150, h: 80, size: 18, fill: C.ochreSoft }, a1: { k: 'arrow', x1: 185, y1: 180, x2: 240, y2: 180 }, ...cap('the compiler checks it and turns it into machine code') },
    { bin: { k: 'crate', x: 460, y: 140, value: './app', kind: 'one file, runs anywhere', w: 150, h: 80, size: 18, fill: C.sageSoft }, a2: { k: 'arrow', x1: 400, y1: 180, x2: 455, y2: 180 }, ...cap('you get one program file. go run does both steps at once', C.sage) },
  ),
  'Source file to compiler to a single program',
)

const fmtPic = framesPicture(
  beats(
    { t: { k: 'crate', x: 120, y: 60, value: '"%s scored %.1f"', kind: 'a template with holes', w: 400, h: 70, size: 20, fill: C.paper3 }, ...cap('Printf fills a template') },
    { a: { k: 'token', x: 200, y: 210, r: 36, label: 'Asha' }, b: { k: 'token', x: 420, y: 210, r: 36, label: '87.5' }, ...cap('%s takes text, %.1f a number with one decimal') },
    { o: { k: 'bubble', x: 320, y: 300, text: 'Asha scored 87.5' }, ...cap('', C.ink2) },
  ),
  'A Printf template filled with a name and a mark',
)

const unused = framesPicture(
  beats(
    { c: { k: 'crate', x: 220, y: 120, value: 'city := "Pune"', kind: 'made but never used', w: 220, h: 80, size: 18, fill: C.paper }, ...cap('a variable nobody reads') },
    { c: { fill: C.redSoft }, e: { k: 'bubble', x: 330, y: 280, text: 'declared and not used: city' }, ...cap('Go refuses to build. Leftovers are treated as mistakes', C.red) },
  ),
  'An unused variable stopping the build',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'Which file does every Go program start running from?',
    options: ['The first function in any file', 'func main in package main'],
    answer: 1,
    explain: 'Go looks for package main and runs its main function.',
  },
  {
    kind: 'choose',
    prompt: 'fmt.Printf("%.2f", 3.14159) prints…',
    options: ['3.14159', '3.14', '3'],
    answer: 1,
    explain: '%.2f means a number with two decimals.',
  },
  {
    kind: 'choose',
    prompt: 'You write x := 5 and never use x. What happens?',
    options: ['A warning, then it runs', 'It won’t compile'],
    answer: 1,
    explain: 'Go treats unused variables and imports as errors.',
  },
]

export default function HelloGo() {
  return (
    <PictureLesson
      track="go"
      lesson="hello-go"
      scenes={[
        {
          title: 'Text in, program out',
          say: 'Go compiles your file into one program you can copy anywhere.',
          code: S.hello,
          beats: [
            { line: 1, note: 'package main.' },
            { line: 5, note: 'main runs first.' },
            { line: 7, note: 'Prints and adds.' },
          ],
          picture: build,
          inside: inside('hello'),
          insideLabel: 'Output',
        },
        {
          title: 'Templates with holes',
          say: 'Printf fills %s, %d and %.1f with your values.',
          code: S.printf,
          beats: [
            { line: 8, note: 'The template.' },
            { line: 8, note: 'The values.' },
            { line: 8, note: 'The line.' },
          ],
          picture: fmtPic,
          inside: inside('printf'),
          insideLabel: 'Output',
        },
        {
          title: 'No leftovers',
          say: 'An unused variable is a compile error in Go.',
          code: S.unused,
          beats: [
            { line: 6, note: 'Made.' },
            { line: 6, note: 'Never used.' },
          ],
          picture: unused,
          inside: inside('unused'),
          insideLabel: 'The compiler says',
        },
      ]}
      guesses={{ 2: { at: 0, q: 'city is never used. What does Go do?', options: ['Refuses to build', 'Runs and ignores it'], answer: 0 } }}
      examples={[
        { where: 'Docker and Kubernetes', code: 'Both are written in Go' },
        { where: 'A quick server', code: 'http.ListenAndServe(":8080", nil)' },
        { where: 'Shipping a tool', code: 'go build -o mytool' },
      ]}
      lab={{ prompt: 'A bill line printed with Printf. Change the item and quantity.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['package main + func main() is where it starts.', 'go run compiles and runs.', 'Unused variables are errors.']}
      practice={practice}
    />
  )
}
