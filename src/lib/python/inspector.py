# Runs a Python program one top-level statement at a time and records, after
# each statement, which names exist and which objects they refer to.
# The same code runs in CPython (to pre-compute lesson figures at build time)
# and in Pyodide (when a reader edits and runs code in the browser).
import ast, io, json, sys, types

def _manifold_trace(src, max_items=12):
    ns = {}
    steps = []
    keys = {}

    def key(o):
        k = id(o)
        if k not in keys:
            keys[k] = 'o%d' % len(keys)
        return keys[k]

    def describe(o, objects, depth):
        k = key(o)
        if k in objects:
            return k
        node = {'type': type(o).__name__}
        objects[k] = node
        if isinstance(o, (list, tuple)) and depth < 2:
            node['items'] = [describe(x, objects, depth + 1) for x in list(o)[:max_items]]
            node['len'] = len(o)
        elif isinstance(o, dict) and depth < 2:
            node['pairs'] = [[describe(a, objects, depth + 1), describe(b, objects, depth + 1)] for a, b in list(o.items())[:max_items]]
            node['len'] = len(o)
        elif isinstance(o, (set, frozenset)) and depth < 2:
            node['items'] = [describe(x, objects, depth + 1) for x in sorted(o, key=repr)[:max_items]]
            node['len'] = len(o)
        elif isinstance(o, types.FunctionType):
            node['repr'] = 'function ' + o.__name__
        else:
            r = repr(o)
            node['repr'] = r if len(r) <= 32 else r[:29] + '...'
        return k

    def snapshot(line, out, error):
        objects = {}
        names = []
        for name, val in ns.items():
            if name.startswith('__') or isinstance(val, types.ModuleType):
                continue
            names.append({'name': name, 'ref': describe(val, objects, 0)})
        steps.append({'line': line, 'names': names, 'objects': objects, 'stdout': out, 'error': error})

    try:
        tree = ast.parse(src)
    except SyntaxError as e:
        return json.dumps({'steps': [], 'error': 'SyntaxError: %s (line %s)' % (e.msg, e.lineno)})
    snapshot(0, '', None)
    out_all = ''
    for stmt in tree.body:
        buf = io.StringIO()
        old = sys.stdout
        sys.stdout = buf
        error = None
        try:
            exec(compile(ast.Module(body=[stmt], type_ignores=[]), '<lesson>', 'exec'), ns)
        except Exception as e:  # show the error the way Python reports it
            error = '%s: %s' % (type(e).__name__, e)
        finally:
            sys.stdout = old
        out_all += buf.getvalue()
        snapshot(getattr(stmt, 'end_lineno', stmt.lineno), out_all, error)
        if error:
            break
    return json.dumps({'steps': steps, 'error': None})
