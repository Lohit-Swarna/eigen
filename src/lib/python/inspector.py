# Runs a Python program line by line (like a debugger) and records, before
# each line runs and once at the end, which names exist in each active frame
# and which objects they refer to. The same code runs in CPython (to
# pre-compute lesson figures at build time) and in Pyodide (live labs).
import ast, io, json, sys, types

import re

def _manifold_trace(src, max_items=12, max_steps=150, max_events=300000):
    keys = {}
    steps = []
    out = io.StringIO()

    def key(o):
        # Keep a reference to every object we name, so Python can't reuse its
        # address for a new object; otherwise two objects could share a name.
        k = id(o)
        if k not in keys:
            keys[k] = ('o%d' % len(keys), o)
        return keys[k][0]

    def describe(o, objects, depth):
        k = key(o)
        if k in objects:
            return k
        node = {'type': type(o).__name__}
        objects[k] = node
        if isinstance(o, (list, tuple)) and depth < 3:
            node['items'] = [describe(x, objects, depth + 1) for x in list(o)[:max_items]]
            node['len'] = len(o)
        elif isinstance(o, dict) and depth < 3:
            node['pairs'] = [[describe(a, objects, depth + 1), describe(b, objects, depth + 1)] for a, b in list(o.items())[:max_items]]
            node['len'] = len(o)
        elif isinstance(o, (set, frozenset)) and depth < 3:
            node['items'] = [describe(x, objects, depth + 1) for x in sorted(o, key=repr)[:max_items]]
            node['len'] = len(o)
        elif isinstance(o, types.FunctionType):
            node['repr'] = 'function ' + o.__name__ + '()'
        elif isinstance(o, type):
            node['repr'] = 'class ' + o.__name__
            node['type'] = 'class'
        elif isinstance(o, types.ModuleType):
            node['repr'] = 'module ' + o.__name__
            node['type'] = 'module'
        elif hasattr(o, '__dict__') and not isinstance(o, (types.BuiltinFunctionType, types.MethodType)) and depth < 3:
            attrs = {a: v for a, v in vars(o).items() if not a.startswith('_')}
            node['fields'] = [[a, describe(v, objects, depth + 1)] for a, v in list(attrs.items())[:max_items]]
        else:
            # memory addresses differ on every run, so leave them out
            r = re.sub(r' at 0x[0-9a-fA-F]+', '', repr(o))
            node['repr'] = r if len(r) <= 32 else r[:29] + '...'
        return k

    hidden = set()

    def frame_names(f, is_global):
        objects_names = []
        for name, val in f.f_locals.items():
            if name.startswith('__') or name in hidden:
                continue
            if isinstance(val, (types.BuiltinFunctionType,)):
                continue
            objects_names.append((name, val))
        return objects_names

    def snapshot(frame, line, event):
        stack = []
        f = frame
        while f is not None:
            if f.f_code.co_filename == '<lesson>' and not is_class_body(f.f_code):
                stack.append(f)
            f = f.f_back
        stack.reverse()
        objects = {}
        frames = []
        for f in stack:
            is_global = f.f_code.co_name == '<module>'
            names = [{'name': n, 'ref': describe(v, objects, 0)} for n, v in frame_names(f, is_global)]
            frames.append({'name': 'Global' if is_global else f.f_code.co_name + '()', 'names': names})
        steps.append({'line': line, 'event': event, 'frames': frames, 'objects': objects, 'stdout': out.getvalue(), 'error': None})

    class TooLong(Exception):
        pass

    budget = [0]

    def is_class_body(code):
        # Function code is 'optimized' (flag 0x1); module and class bodies are not.
        return code.co_name != '<module>' and not (code.co_flags & 0x1)

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != '<lesson>' or is_class_body(frame.f_code):
            return None
        if event in ('line', 'return'):
            if len(steps) >= max_steps:
                # Stop drawing, but let the program finish, up to a hard limit for endless loops.
                budget[0] += 1
                if budget[0] > max_events:
                    raise TooLong()
                return tracer
            snapshot(frame, frame.f_lineno, event)
            if event == 'return':
                r = re.sub(r' at 0x[0-9a-fA-F]+', '', repr(arg))
                steps[-1]['returns'] = r if len(r) <= 32 else r[:29] + '...'
                steps[-1]['func'] = frame.f_code.co_name
        return tracer

    try:
        code = compile(src, '<lesson>', 'exec')
    except SyntaxError as e:
        return json.dumps({'steps': [], 'error': 'SyntaxError: %s (line %s)' % (e.msg, e.lineno)})
    g = {'__name__': '__main__'}
    old_out = sys.stdout
    sys.stdout = out
    error = None
    last_line = 0
    try:
        sys.settrace(tracer)
        exec(code, g)
    except TooLong:
        error = 'Stopped: the program ran for too long (it may loop forever).'
    except BaseException as e:
        tb = e.__traceback__
        while tb is not None:
            if tb.tb_frame.f_code.co_filename == '<lesson>':
                last_line = tb.tb_lineno
            tb = tb.tb_next
        error = '%s: %s' % (type(e).__name__, e)
    finally:
        sys.settrace(None)
        sys.stdout = old_out
    # keep only one snapshot per (line, event) transition: drop 'return' events from module level
    steps[:] = [s for s in steps if not (s['event'] == 'return' and len(s['frames']) <= 1)]
    # a statement spread over several lines can report the same line repeatedly; keep one
    kept = []
    for s in steps:
        if kept and s['event'] == 'line' and kept[-1]['event'] == 'line' and s['line'] == kept[-1]['line'] and s['frames'] == kept[-1]['frames'] and s['stdout'] == kept[-1]['stdout']:
            continue
        kept.append(s)
    steps[:] = kept
    objects = {}
    names = [{'name': n, 'ref': describe(v, objects, 0)} for n, v in g.items() if not n.startswith('__')]
    steps.append({'line': last_line, 'event': 'end', 'frames': [{'name': 'Global', 'names': names}], 'objects': objects, 'stdout': out.getvalue(), 'error': error})
    result = {'steps': steps, 'error': error}
    if budget[0]:
        result['truncated'] = max_steps
    return json.dumps(result)
