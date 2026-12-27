import { JsPlay, type JsChallenge } from '../../components/play/JsPlay'

const challenges: JsChallenge[] = [
  {
    goal: 'Make user an object with name "Asha" and city "Pune".',
    starter: '\n',
    tests: [{ expr: 'user', expect: '({ name: "Asha", city: "Pune" })' }],
    needs: [[new RegExp('\\{'), 'use { } to make an object.']],
    hint: 'const user = { name: "Asha", city: "Pune" }',
    win: 'Two keys, two values, one object.',
  },
  {
    goal: 'Asha moved. Change city to "Chennai" and add an age of 21.',
    starter: 'const user = { name: "Asha", city: "Pune" }\n',
    tests: [{ expr: 'user', expect: '({ name: "Asha", city: "Chennai", age: 21 })' }],
    needs: [[new RegExp('user\\.city|user\\["city"\\]'), 'change user.city.']],
    hint: 'user.city = "Chennai"\nuser.age = 21',
    win: 'const kept the same object; its insides could still change.',
  },
  {
    goal: 'Make total: the sum of every price in the cart object.',
    starter: 'const cart = { pen: 15, notebook: 60, bag: 1299 }\n',
    tests: [{ expr: 'total', expect: '1374' }],
    needs: [[new RegExp('Object\\.values'), 'use Object.values.']],
    hint: 'const total = Object.values(cart).reduce((a, b) => a + b, 0)',
    win: 'Object.values turned the rows into a list you could add up.',
  },
]

export const objectsPlay = <JsPlay id="track/javascript/objects" challenges={challenges} />
