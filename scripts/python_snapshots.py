"""Pre-computes the memory figures for lessons that trace Python code.

For every src/chapters/*/snippets.json, runs each snippet through the same
inspector that the browser uses (src/lib/python/inspector.py) and writes
snapshots.json next to it. With --check, fails if a snapshots file is stale.
"""
import glob, json, os, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ns = {}
exec(open(os.path.join(ROOT, 'src/lib/python/inspector.py')).read(), ns)
trace = ns['_manifold_trace']

check = '--check' in sys.argv
stale = []
paths = glob.glob(os.path.join(ROOT, 'src/chapters/*/snippets.json')) + [p for p in glob.glob(os.path.join(ROOT, 'src/tracks/*/*.snippets.json')) if '/rust/' not in p and '/go/' not in p]
for path in sorted(paths):
    snippets = json.load(open(path))
    result = {}
    for k, v in snippets.items():
        # Run each program in an empty folder, so lessons that write files start clean.
        here = os.getcwd()
        with tempfile.TemporaryDirectory() as tmp:
            os.chdir(tmp)
            try:
                result[k] = json.loads(trace(v))
            finally:
                os.chdir(here)
    out = path.replace('snippets.json', 'snapshots.json')
    text = json.dumps(result, indent=1, sort_keys=True) + '\n'
    if check:
        if not os.path.exists(out) or open(out).read() != text:
            stale.append(out)
    else:
        open(out, 'w').write(text)
        print('wrote', os.path.relpath(out, ROOT))
if stale:
    print('Stale lesson snapshots (run: python3 scripts/python_snapshots.py):', *stale, sep='\n  ')
    sys.exit(1)
