import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './files.snapshots.json'
import snippets from './files.snippets.json'

export default function Files() {
  return (
    <PyLesson
      lesson="files"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'write',
          title: 'Writing, and adding to, a file',
          caption: '"w" starts afresh; "a" appends',
          body: (
            <>
              <p>
                A notes app must remember your list after you close it, so it saves a file. <code>open(name, "w")</code> opens for writing, replacing anything already there; <code>"a"</code> appends to the end. <code>with</code> closes the file for you when the block ends.
              </p>
              <Aside>
                <code>write</code> adds no line breaks of its own, so each line ends with <code>\n</code>.
              </Aside>
            </>
          ),
        },
        {
          key: 'read',
          title: 'Reading it back',
          caption: 'Loop over a file line by line',
          body: (
            <>
              <p>
                Opened without a mode, a file is for reading. Looping over it gives one line at a time, each still ending in <code>\n</code>, which <code>strip()</code> removes. This works even for files far too big to fit in memory.
              </p>
            </>
          ),
        },
        {
          key: 'csv',
          title: 'Tables in CSV',
          caption: 'csv.writer out, csv.DictReader in',
          body: (
            <>
              <p>
                Spreadsheets export <strong>CSV</strong>: one row per line, commas between fields. The <code>csv</code> module writes and reads it correctly, quotes and all. <code>DictReader</code> gives each row as a dictionary keyed by the header.
              </p>
              <p>Note the values come back as text, so the quantities need <code>int()</code>.</p>
            </>
          ),
        },
        {
          key: 'json',
          title: 'Settings in JSON',
          caption: 'A dictionary saved and loaded unchanged',
          body: (
            <>
              <p>
                <strong>JSON</strong> stores dictionaries and lists as text, numbers and all. <code>json.dump</code> saves; <code>json.load</code> loads, and what comes back equals what went in. Apps use it for settings, and web APIs use it to send data.
              </p>
              <Try>The labs keep files in a private folder inside this page. They vanish when you leave.</Try>
            </>
          ),
        },
      ]}
      lab={{ caption: 'A tiny diary', body: <p>Each run appends a line to the diary and reads it all back. Press Run a few times and watch it grow.</p> }}
      takeaways={[
        'open(name, "w") writes afresh, "a" appends, and no mode reads; with closes the file.',
        'Looping over a file gives one line at a time; strip() removes the line break.',
        'The csv module reads and writes tables; values come back as text.',
        'json.dump and json.load save and load dictionaries and lists.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'A file already holds three lines. You open it with "w" and write one line. How many lines does it have now?',
          options: ['4', '1', '3'],
          answer: 1,
          explain: '"w" empties the file first. Use "a" to add to the end.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>save_and_count(path, lines)</code> that writes each string in <code>lines</code> to the file on its own line, then reads the file back and returns how many lines it has.
            </>
          ),
          starter: `def save_and_count(path, lines):\n    return 0\n`,
          tests: [
            { expr: 'save_and_count("t.txt", ["a", "b", "c"])', expect: '3' },
            { expr: 'save_and_count("t.txt", ["only"])', expect: '1', label: 'writing again replaces the old lines' },
          ],
          hint: <>Write with <code>"w"</code> and <code>line + "\n"</code>; read back with <code>len(f.readlines())</code>.</>,
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>roundtrip(data)</code> that saves a dictionary to <code>data.json</code> and returns what <code>json.load</code> gives back.
            </>
          ),
          starter: `import json\n\ndef roundtrip(data):\n    return None\n`,
          tests: [{ expr: 'roundtrip({"theme": "dark", "font": 14})', expect: '{"theme": "dark", "font": 14}' }],
        },
      ]}
    />
  )
}
