import { Aside } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './dates-and-times.snapshots.json'
import snippets from './dates-and-times.snippets.json'

export default function DatesAndTimes() {
  return (
    <PyLesson
      lesson="dates-and-times"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'date',
          title: 'Days until the exam',
          caption: 'Subtracting dates gives a timedelta',
          body: (
            <>
              <p>
                A study planner counts down to an exam. The <code>datetime</code> module’s <code>date</code> holds a calendar day; subtracting two dates gives a <code>timedelta</code>, whose <code>.days</code> is the gap.
              </p>
              <p>
                <code>strftime</code> formats a date for people: <code>%A</code> is the weekday, <code>%d</code> the day, <code>%B</code> the month name, <code>%Y</code> the year.
              </p>
            </>
          ),
        },
        {
          key: 'add',
          title: 'Due in fourteen days',
          caption: 'Adding a timedelta; weekday() counts from Monday as 0',
          body: (
            <>
              <p>
                A library book is due 14 days after it’s borrowed. Add <code>timedelta(days=14)</code> and the month and year roll over by themselves: 27 December plus 14 days is 10 January.
              </p>
              <p>
                <code>weekday()</code> returns 0 for Monday up to 6 for Sunday. Here it’s 6: the book is due on a Sunday, when the library is shut. Real apps check for that.
              </p>
            </>
          ),
        },
        {
          key: 'parse',
          title: 'Reading dates typed by people',
          caption: 'strptime parses; strftime formats',
          body: (
            <>
              <p>
                Text like <code>"27/12/2026 18:45"</code> becomes a <code>datetime</code> with <code>strptime</code> and a pattern that says where each part is. <code>%I:%M %p</code> prints 12-hour time with AM or PM.
              </p>
              <Aside>
                For times in different places, use time zones (the <code>zoneinfo</code> module). A time without a zone is ambiguous: 18:45 in Kolkata isn’t 18:45 in London.
              </Aside>
            </>
          ),
        },
      ]}
      lab={{ caption: 'Age in years and days', body: <p>The lab works out an age the careful way, checking whether this year’s birthday has passed yet. Try your own birthday.</p> }}
      takeaways={[
        'date holds a calendar day; datetime adds a time of day.',
        'Subtracting dates gives a timedelta; adding a timedelta moves a date, rolling months and years over.',
        'strftime formats dates as text; strptime reads text into dates using the same codes.',
        'weekday() runs from 0 (Monday) to 6 (Sunday); use time zones for times in different places.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: (
            <>
              What does <code>date(2027, 1, 1).weekday()</code> return if 1 January 2027 is a Friday?
            </>
          ),
          options: ['5', '4', '6'],
          answer: 1,
          explain: 'Monday is 0, so Friday is 4.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>days_between(a, b)</code> that takes two dates as text like <code>"2026-12-27"</code> and returns the number of days from a to b.
            </>
          ),
          starter: `from datetime import date\n\ndef days_between(a, b):\n    return 0\n`,
          tests: [
            { expr: 'days_between("2026-12-27", "2027-03-15")', expect: '78' },
            { expr: 'days_between("2028-02-28", "2028-03-01")', expect: '2', label: 'knows 2028 is a leap year' },
          ],
          hint: <><code>date.fromisoformat(a)</code> reads that format.</>,
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>due_date(borrowed)</code>: add 14 days to the <code>date</code>, and if that lands on a Sunday, move it to Monday.
            </>
          ),
          starter: `from datetime import date, timedelta\n\ndef due_date(borrowed):\n    return borrowed\n`,
          tests: [
            { expr: 'due_date(date(2026, 12, 27))', expect: 'date(2027, 1, 11)', label: 'a Sunday moves to Monday' },
            { expr: 'due_date(date(2026, 12, 28))', expect: 'date(2027, 1, 11)' },
          ],
        },
      ]}
    />
  )
}
