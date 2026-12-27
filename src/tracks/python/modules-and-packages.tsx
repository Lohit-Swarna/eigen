import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import { Terminal } from '../../components/python/Terminal'
import snapshots from './modules-and-packages.snapshots.json'
import snippets from './modules-and-packages.snippets.json'

export default function ModulesAndPackages() {
  return (
    <PyLesson
      lesson="modules-and-packages"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'import',
          title: 'Borrowing code: import',
          caption: 'import adds one name per module',
          body: (
            <>
              <p>
                You don’t write a square root or a median yourself. Python ships with a <strong>standard library</strong> of modules, and <code>import math</code> brings one in under the name <code>math</code>. Its tools are reached with a dot: <code>math.pi</code>, <code>statistics.median</code>.
              </p>
            </>
          ),
        },
        {
          key: 'from',
          title: 'from … import, and dates',
          caption: 'Pull in just the names you need',
          body: (
            <>
              <p>
                <code>from random import choice</code> brings in one name directly, so you write <code>choice(…)</code> instead of <code>random.choice(…)</code>. <code>datetime</code> handles dates; <code>strftime</code> formats them.
              </p>
            </>
          ),
        },
        {
          key: 'alias',
          title: 'Short names with as',
          caption: 'import json as js',
          body: (
            <>
              <p>
                <code>as</code> gives a module a shorter name. Some are near-universal: <code>import numpy as np</code>, <code>import pandas as pd</code>. Here, the <code>json</code> module turns a dictionary into text and back, the format web APIs use.
              </p>
            </>
          ),
        },
        {
          title: 'Installing more with pip',
          caption: 'A project folder with its own environment',
          figure: (
            <Terminal
              title="A new project"
              lines={[
                { kind: 'cmd', text: 'mkdir weather-app && cd weather-app' },
                { kind: 'cmd', text: 'python3 -m venv .venv' },
                { kind: 'cmd', text: 'source .venv/bin/activate' },
                { kind: 'note', text: 'Windows: .venv\\Scripts\\activate' },
                { kind: 'cmd', text: 'pip install requests', prompt: '(.venv) $' },
                { kind: 'out', text: 'Successfully installed requests-2.x …' },
                { kind: 'cmd', text: 'pip freeze > requirements.txt', prompt: '(.venv) $' },
              ]}
            />
          ),
          body: (
            <>
              <p>
                Beyond the standard library are hundreds of thousands of <strong>packages</strong> on the Python Package Index. <code>pip install</code> fetches one. Give each project its own <strong>virtual environment</strong> (<code>venv</code>), so one project’s packages never clash with another’s.
              </p>
              <p>
                <code>requirements.txt</code> lists exactly what you installed, so anyone can rebuild it with <code>pip install -r requirements.txt</code>.
              </p>
              <Aside>Install packages by their exact names. Look-alike names on the package index are a known trick for spreading malware.</Aside>
            </>
          ),
        },
        {
          title: 'Your own modules',
          caption: 'Any .py file can be imported',
          figure: (
            <Terminal
              title="Two files in one folder"
              lines={[
                { kind: 'note', text: 'prices.py' },
                { kind: 'out', text: 'def gst(price):' },
                { kind: 'out', text: '    return round(price * 1.18, 2)' },
                { kind: 'note', text: 'app.py' },
                { kind: 'out', text: 'from prices import gst' },
                { kind: 'out', text: 'print(gst(500))' },
                { kind: 'cmd', text: 'python3 app.py' },
                { kind: 'out', text: '590.0' },
              ]}
            />
          ),
          body: (
            <>
              <p>
                Every <code>.py</code> file is a module. Put related functions in <code>prices.py</code>, and any file in the same folder can <code>from prices import gst</code>. A folder of modules with an <code>__init__.py</code> is a <strong>package</strong>.
              </p>
              <Try>The lab can only use the standard library, so explore it: try the string, math and statistics modules.</Try>
            </>
          ),
        },
      ]}
      lab={{ caption: 'Exploring the standard library', body: <p>Print <code>dir(math)</code> to see everything the math module offers, then try two of them.</p> }}
      takeaways={[
        'import module adds one name; reach its tools with a dot.',
        'from module import name brings in a name directly; as gives a shorter alias.',
        'The standard library covers maths, statistics, randomness, dates, JSON, CSV and much more.',
        'pip installs packages from the Python Package Index; use one venv per project and record requirements.txt.',
        'Any .py file is a module you can import; a folder of them is a package.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: (
            <>
              After <code>from math import sqrt</code>, which call works?
            </>
          ),
          options: [<code>math.sqrt(9)</code>, <code>sqrt(9)</code>, 'Both'],
          answer: 1,
          explain: 'from … import brings in only the name sqrt; the name math isn’t defined.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Using the <code>statistics</code> module, write <code>spread(values)</code> that returns a tuple of the mean and the median.
            </>
          ),
          starter: `import statistics\n\ndef spread(values):\n    return (0, 0)\n`,
          tests: [{ expr: 'spread([3, 4, 8, 9, 100])', expect: '(24.8, 8)' }],
        },
        {
          kind: 'choose',
          prompt: 'Why give each project its own virtual environment?',
          options: ['It makes Python faster', 'So one project’s packages and versions can’t break another’s', 'pip refuses to work without one'],
          answer: 1,
          explain: 'Each environment keeps its own set of installed packages.',
        },
      ]}
    />
  )
}
