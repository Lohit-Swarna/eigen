import { Aside, ChapterShell, Try } from '../../components/ChapterShell'
import { traced } from '../../components/python/traced'
import snapshots from './snapshots.json'
import snippets from './snippets.json'

export default function ClassesAndObjects() {
  const { steps, stage } = traced(
    snippets,
    snapshots,
    [
      {
        key: 'class',
        title: 'A class is a blueprint',
        caption: 'One Account object with two fields',
        body: (
          <>
            <p>
              Object-oriented programming bundles data with the code that works on it. A <strong>class</strong> describes a kind of thing; an <strong>object</strong> is one actual thing made from it.
            </p>
            <p>
              <code>Account("Asha", 500)</code> makes a new object and runs <code>__init__</code> on it. Inside, <code>self</code> is the new object, and <code>self.owner = owner</code> stores a field on it. The figure draws those fields inside the object.
            </p>
            <Try>Step to line 3 to see the frame of __init__() with self pointing at the half-built object.</Try>
          </>
        ),
      },
      {
        key: 'method',
        title: 'Methods act on their object',
        caption: 'deposit changes mine.balance',
        body: (
          <>
            <p>
              A <strong>method</strong> is a function written inside a class. Calling <code>mine.deposit(250)</code> passes <code>mine</code> in as <code>self</code>, so the method can read and change that object’s fields.
            </p>
            <p>That’s the point of a class: the balance and the rule for changing it live together, so the rest of the program doesn’t need to know how a deposit works.</p>
          </>
        ),
      },
      {
        key: 'two',
        title: 'Each object keeps its own fields',
        caption: 'Changing b.x leaves a.x alone',
        body: (
          <>
            <p>
              Two objects from the same class are separate. <code>a</code> and <code>b</code> both have an <code>x</code> and a <code>y</code>, but they are different fields in different objects.
            </p>
            <p>Changing <code>b.x</code> touches only <code>b</code>. Compare this with two names for one list in the earlier lesson, where a change showed through both.</p>
          </>
        ),
      },
      {
        key: 'inherit',
        title: 'Inheritance shares behaviour',
        caption: 'Square gets describe() from Shape',
        body: (
          <>
            <p>
              <code>class Square(Shape)</code> says a square is a kind of shape. It gets every method that <code>Shape</code> has, like <code>describe</code>, and adds its own, like <code>area</code>.
            </p>
            <p>
              When <code>describe</code> calls <code>self.area()</code>, Python looks on the object’s own class first and finds the square’s version. Watch the frames stack up: <code>describe()</code> calls <code>area()</code>.
            </p>
            <Aside>Use inheritance when one kind really is a special case of another. When you only want to reuse a little code, a plain function is often simpler.</Aside>
          </>
        ),
      },
    ],
    {
      title: 'Your turn',
      caption: 'A Student with marks',
      body: (
        <p>
          The lab holds a <code>Student</code> class. Add a method <code>best()</code> that returns the highest mark, then call it.
        </p>
      ),
    },
  )

  return (
    <ChapterShell
      id="classes-and-objects"
      steps={steps}
      stage={stage}
      hint="Click a line to step"
      takeaways={[
        'A class describes a kind of thing; each object made from it holds its own fields.',
        '__init__ runs when an object is made, and self is the object being set up.',
        'Methods are functions inside a class that act on the object passed as self.',
        'A subclass inherits its parent’s methods and can add or replace its own.',
      ]}
      checks={[
        {
          question: (
            <>
              In <code>mine.deposit(250)</code>, what is <code>self</code> inside <code>deposit</code>?
            </>
          ),
          options: ['The Account class', <>The object <code>mine</code></>, <>The number 250</>],
          answer: 1,
          explain: 'Calling a method through an object passes that object in as self.',
        },
        {
          question: 'Two Point objects are made from the same class. You change one’s x. What happens to the other’s x?',
          options: ['It changes too', 'Nothing', 'It becomes None'],
          answer: 1,
          explain: 'Each object has its own fields.',
        },
      ]}
      exercises={[
        <>
          Write a <code>Rectangle</code> class with <code>width</code>, <code>height</code> and an <code>area()</code> method.
        </>,
        <>
          Add a <code>withdraw</code> method to <code>Account</code> that refuses to go below zero.
        </>,
        <>
          Make <code>Circle(Shape)</code> with its own <code>area()</code> and check that <code>describe()</code> still works.
        </>,
      ]}
    />
  )
}
