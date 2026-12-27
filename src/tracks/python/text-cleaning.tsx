import { Aside, Try } from '../../components/ChapterShell'
import { TrackShell } from '../../components/TrackShell'
import { traced } from '../../components/python/traced'
import snapshots from './text-cleaning.snapshots.json'
import snippets from './text-cleaning.snippets.json'

export default function TextCleaning() {
  const { steps, stage } = traced(
    snippets,
    snapshots,
    [
      {
        key: 'strip',
        title: 'The form is messy',
        caption: 'Spaces, a newline and odd capitals, fixed in two calls',
        body: (
          <>
            <p>
              A college fest opens registrations with a web form. Three hundred students type their names, emails and phone numbers, each in their own style: extra spaces, CAPITALS, a stray line break from pasting.
            </p>
            <p>
              Before anyone can print badges, the text needs cleaning. <code>strip()</code> removes spaces and line breaks from both ends; <code>title()</code> gives each word one capital. Each call returns a <em>new</em> string, so we assign it back to <code>name</code>.
            </p>
            <Aside>Strings can’t be changed in place. Every string method hands back a new string and leaves the old one alone.</Aside>
          </>
        ),
      },
      {
        key: 'phone',
        title: 'Taking pieces with slices',
        caption: 'The last ten digits, and the country code',
        body: (
          <>
            <p>
              Phone numbers arrive with spaces and a country code. <code>replace(" ", "")</code> removes the spaces, and slicing takes the piece we want: <code>digits[-10:]</code> means “from ten characters before the end, to the end”.
            </p>
            <p>
              Slices count positions between characters, from 0. <code>digits[:3]</code> is the first three characters, here <code>+91</code>.
            </p>
          </>
        ),
      },
      {
        key: 'split',
        title: 'Splitting a row into fields',
        caption: 'One line of text becomes three names',
        body: (
          <>
            <p>
              The form exports each sign-up as one line with commas between the fields. <code>split(",")</code> cuts it into a list, and unpacking ties each part to a name.
            </p>
            <p>
              Splitting again finds smaller pieces: the part of the email before the <code>@</code>, or the first word of the name.
            </p>
            <Try>Step to line 3 and look at email in the figure, then at user one line later.</Try>
          </>
        ),
      },
      {
        key: 'fstring',
        title: 'Putting text back together',
        caption: 'An f-string fills the gaps',
        body: (
          <>
            <p>
              The confirmation message needs the name, seat and fee in a sentence. An <strong>f-string</strong>, a string with <code>f</code> in front, fills each <code>{'{…}'}</code> with the value of the expression inside.
            </p>
            <p>
              After a colon you can format the value: <code>{'{fee:.2f}'}</code> always shows two decimal places, which is what money needs.
            </p>
          </>
        ),
      },
    ],
    {
      title: 'Your turn',
      caption: 'Clean every row',
      body: (
        <p>
          The lab cleans three messy rows in a loop. <code>" ".join(name.split())</code> is a common trick: split on any run of spaces, then join with exactly one. Add a messier row and see if it survives.
        </p>
      ),
    },
  )
  return (
    <TrackShell
      track="python"
      lesson="text-cleaning"
      steps={steps}
      stage={stage}
      hint="Click a line to step"
      takeaways={[
        'Strings never change in place; methods like strip, lower, title and replace return new strings.',
        'Slices take pieces by position: s[:3], s[-10:], s[2:5].',
        'split cuts text into a list; join glues a list back into text.',
        'f-strings build text from values, with formats such as :.2f for money.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does this print?',
          code: `word = "  Data  "\nprint(word.strip().lower())`,
          options: [<code>'  data  '</code>, <code>data</code>, <code>Data</code>],
          answer: 1,
          explain: 'strip removes the spaces at both ends, then lower makes every letter small.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>clean_name(s)</code> so that <code>clean_name("  asha   rao ")</code> returns <code>"Asha Rao"</code>: one space between words, each word capitalised.
            </>
          ),
          starter: `def clean_name(s):\n    # your code here\n    return s\n`,
          tests: [
            { expr: 'clean_name("  asha   rao ")', expect: '"Asha Rao"' },
            { expr: 'clean_name("MEERA")', expect: '"Meera"' },
            { expr: 'clean_name(" dev  k  s")', expect: '"Dev K S"' },
          ],
          hint: (
            <>
              <code>s.split()</code> with no argument splits on any run of spaces. Then <code>" ".join(…)</code> and <code>.title()</code>.
            </>
          ),
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>last10(phone)</code> that keeps only the digits of a phone number and returns the last ten, so <code>last10("+91 98765-43210")</code> is <code>"9876543210"</code>.
            </>
          ),
          starter: `def last10(phone):\n    digits = ""\n    for ch in phone:\n        pass  # keep ch if it's a digit\n    return digits[-10:]\n`,
          tests: [
            { expr: 'last10("+91 98765-43210")', expect: '"9876543210"' },
            { expr: 'last10("098765 43210")', expect: '"9876543210"' },
            { expr: 'last10("(91) 99999 00000")', expect: '"9999900000"' },
          ],
          hint: (
            <>
              <code>ch.isdigit()</code> is True for 0 to 9. Add it with <code>digits = digits + ch</code>.
            </>
          ),
        },
        {
          kind: 'lines',
          prompt: 'This should print the username, the part before the @. Which line is wrong?',
          code: `email = "ravi.k@college.edu"\nparts = email.split("@")\nuser = parts[1]\nprint(user)`,
          answer: 3,
          explain: 'parts[1] is "college.edu", the part after the @. The username is parts[0].',
        },
      ]}
    />
  )
}
