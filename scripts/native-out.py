#!/usr/bin/env python3
"""Compile and run every Rust and Go snippet in the course and save what it prints.

For each src/tracks/{rust,go}/<lesson>.snippets.json this writes <lesson>.out.json:
{ key: { "stdout": "...", "error": "first compiler error, or null" } }.
The lessons show these outputs, so what you read is what the real compiler did.
Run: python3 scripts/native-out.py
"""
import json, os, re, subprocess, sys, tempfile, glob

ANSI = re.compile(r'\x1b\[[0-9;]*m')

def first_error(text, lang):
    text = ANSI.sub('', text)
    text = re.sub(r'/tmp/\S+?/main\.(rs|go)', lambda m: 'src/main.rs' if m.group(1) == 'rs' else 'main.go', text)
    lines = text.splitlines()
    if lang == 'rust':
        out, take = [], False
        for ln in lines:
            if ln.startswith('error'):
                if out:
                    break
                take = True
            if take:
                if ln.startswith('For more information') or (out and ln.strip() == '' and len(out) > 8):
                    break
                out.append(ln.rstrip())
        return '\n'.join(out[:14]).strip() or text.strip()[:600]
    # go: "./main.go:5:2: message"
    errs = [re.sub(r'^\./main\.go:', 'main.go:', l) for l in lines if l.strip() and not l.startswith('#')]
    return '\n'.join(errs[:4]).strip()

def run(lang, code):
    with tempfile.TemporaryDirectory() as d:
        if lang == 'rust':
            src = os.path.join(d, 'main.rs')
            open(src, 'w').write(code)
            c = subprocess.run(['rustc', '--edition', '2021', '-o', os.path.join(d, 'main'), src], capture_output=True, text=True)
            if c.returncode != 0:
                return {'stdout': '', 'error': first_error(c.stderr, 'rust')}
            r = subprocess.run([os.path.join(d, 'main')], capture_output=True, text=True, timeout=10)
            err = None
            if r.returncode != 0:
                m = [l for l in r.stderr.splitlines() if 'panicked' in l or l.startswith('thread')]
                err = '\n'.join(r.stderr.strip().splitlines()[:2])
            return {'stdout': r.stdout, 'error': err}
        src = os.path.join(d, 'main.go')
        open(src, 'w').write(code)
        env = dict(os.environ, GOCACHE=os.path.join(tempfile.gettempdir(), 'gocache'), GO111MODULE='off', GOFLAGS='')
        r = subprocess.run(['go', 'run', src], capture_output=True, text=True, timeout=60, env=env, cwd=d)
        if r.returncode != 0:
            if 'panic:' in r.stderr or 'fatal error' in r.stderr:
                return {'stdout': r.stdout, 'error': '\n'.join(l for l in r.stderr.strip().splitlines()[:2])}
            return {'stdout': '', 'error': first_error(r.stderr, 'go')}
        return {'stdout': r.stdout, 'error': None}

def main():
    root = os.path.join(os.path.dirname(__file__), '..', 'src', 'tracks')
    only = sys.argv[1:]
    for lang in ('rust', 'go'):
        for path in sorted(glob.glob(os.path.join(root, lang, '*.snippets.json'))):
            name = os.path.basename(path)[:-len('.snippets.json')]
            if only and name not in only:
                continue
            snippets = json.load(open(path))
            out = {k: run(lang, v) for k, v in snippets.items()}
            json.dump(out, open(path.replace('.snippets.json', '.out.json'), 'w'), indent=1, ensure_ascii=False)
            for k, v in out.items():
                print(f'{lang}/{name}/{k}:', (v['stdout'][:200] or '').replace('\n', ' | '), ('  ERROR ' + v['error'].splitlines()[0]) if v['error'] else '')

if __name__ == '__main__':
    main()
