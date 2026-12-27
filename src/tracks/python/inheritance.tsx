import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './inheritance.snapshots.json'
import snippets from './inheritance.snippets.json'

export default function Inheritance() {
  return (
    <PyLesson
      lesson="inheritance"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'inherit',
          title: 'A special kind of vehicle',
          caption: 'AutoRickshaw gets describe() from Vehicle',
          body: (
            <>
              <p>
                A transport app handles cars, bikes and autos. They share a lot, so <code>class AutoRickshaw(Vehicle)</code> <strong>inherits</strong> everything a Vehicle has and adds its own meter.
              </p>
              <p>
                <code>super().__init__(3)</code> runs the parent’s setup first, so the wheels are set the same way for every vehicle.
              </p>
            </>
          ),
        },
        {
          key: 'override',
          title: 'Overriding a method',
          caption: 'NightFare reuses the day fare and adds 50%',
          body: (
            <>
              <p>
                A child class can replace a parent’s method with its own. <code>NightFare.price</code> calls <code>super().price(km)</code> to get the normal fare, then raises it. The loop doesn’t care which kind it has: each object answers <code>price</code> in its own way.
              </p>
              <Try>That last idea has a name, polymorphism: same call, different behaviour per class.</Try>
            </>
          ),
        },
        {
          key: 'dunder',
          title: 'Joining in with Python: special methods',
          caption: 'len(cart) works because of __len__',
          body: (
            <>
              <p>
                Methods with double underscores let your objects work with Python’s own syntax. <code>__len__</code> makes <code>len(cart)</code> work; <code>__repr__</code> decides how the object prints.
              </p>
              <Aside>
                Others you’ll meet: <code>__eq__</code> for <code>==</code>, <code>__lt__</code> for sorting, <code>__add__</code> for <code>+</code>, <code>__iter__</code> for for-loops.
              </Aside>
            </>
          ),
        },
      ]}
      lab={{ caption: 'Shapes that know their area', body: <p>Add a <code>Rectangle</code> with a width and height, and put one in the list.</p> }}
      takeaways={[
        'class Child(Parent) inherits the parent’s methods and can add its own.',
        'super() calls the parent’s version, e.g. super().__init__(…).',
        'Overriding replaces a parent method; calling the same method on different classes gives each one’s behaviour.',
        'Special methods (__len__, __repr__, __eq__ …) connect your class to Python’s built-in syntax.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'NightFare doesn’t define describe(), but Fare does. What happens on NightFare().describe()?',
          options: ['An AttributeError', 'Fare’s describe() runs', 'It returns None'],
          answer: 1,
          explain: 'Python looks in the object’s class, then up through its parents.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              <code>Animal</code> has <code>speak()</code> returning <code>"..."</code>. Write <code>Dog(Animal)</code> whose <code>speak()</code> returns <code>"Woof"</code>.
            </>
          ),
          starter: `class Animal:\n    def speak(self):\n        return "..."\n\n# write Dog here\n`,
          tests: [
            { expr: 'Dog().speak()', expect: '"Woof"' },
            { expr: 'isinstance(Dog(), Animal)', expect: 'True', label: 'a Dog is an Animal' },
          ],
        },
        {
          kind: 'python',
          prompt: (
            <>
              Give <code>Playlist</code> a <code>__len__</code> that returns the number of songs.
            </>
          ),
          starter: `class Playlist:\n    def __init__(self, songs):\n        self.songs = songs\n`,
          tests: [{ expr: 'len(Playlist(["a", "b", "c"]))', expect: '3' }],
        },
      ]}
    />
  )
}
