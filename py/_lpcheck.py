"""Тихий запуск коду учня для автоперевірки завдань (9 клас).
Програма виконується з підготовленими даними для input(), а її виведення
повертається сторінці як текст. Нічого не з'являється в полі «Результат»."""
import builtins
import io
import json
import random
import sys

import _lp

LIMIT = 200000          # скільки рядків коду учня можна виконати в одному тесті


class _NoInput(Exception):
    pass


class _TooLong(Exception):
    pass


def _run_one(code, inputs, seed):
    buf = io.StringIO()
    queue = list(inputs)
    steps = [0]

    def fake_input(prompt=''):
        # підказку й введене значення позначаємо, щоб не плутати їх з виведенням програми
        if not queue:
            buf.write('\x01' + str(prompt) + '\x02')
            raise _NoInput()
        v = str(queue.pop(0))
        buf.write('\x01' + str(prompt) + v + '\n\x02')
        return v

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != '<учень>':
            return None
        return local

    def local(frame, event, arg):
        if event == 'line':
            steps[0] += 1
            if steps[0] > LIMIT:
                raise _TooLong()
        return local

    old_out, old_err, old_in = sys.stdout, sys.stderr, builtins.input
    sys.stdout = buf
    sys.stderr = buf
    builtins.input = fake_input
    random.seed(seed)
    res = {'out': '', 'err': '', 'left': 0}
    g = {'__name__': '__main__', '__builtins__': builtins}
    try:
        c = compile(code, '<учень>', 'exec')
        sys.settrace(tracer)
        exec(c, g)
    except _NoInput:
        res['err'] = 'Програма просить більше даних, ніж передбачено в тесті.'
    except _TooLong:
        res['err'] = 'Програма виконується надто довго. Можливо, цикл ніколи не закінчується.'
    except SystemExit:
        pass
    except BaseException as e:
        try:
            t, h = _lp.explain(e)
        except Exception:
            t, h = 'Помилка', ''
        line = None
        if isinstance(e, SyntaxError):
            line = e.lineno
        else:
            tb = e.__traceback__
            while tb is not None:
                if tb.tb_frame.f_code.co_filename == '<учень>':
                    line = tb.tb_lineno
                tb = tb.tb_next
        res['err'] = ('Рядок %s: ' % line if line else '') + t + ('. ' + h if h else '')
    finally:
        sys.settrace(None)
        sys.stdout, sys.stderr, builtins.input = old_out, old_err, old_in
    res['out'] = buf.getvalue()[:4000]
    res['left'] = len(queue)
    return res


def run(payload):
    p = json.loads(str(payload))
    code = p['code']
    out = []
    for k, t in enumerate(p['tests']):
        out.append(_run_one(code, t.get('i') or [], t.get('seed', 7 + k)))
    return json.dumps(out, ensure_ascii=False)


def syntax(src):
    """Перевіряє лише запис програми (для віконних програм і turtle): '' — помилок немає."""
    try:
        compile(str(src), '<учень>', 'exec')
        return ''
    except SyntaxError as e:
        try:
            t, h = _lp.explain(e)
        except Exception:
            t, h = 'Помилка запису', ''
        return ('Рядок %s: ' % e.lineno if e.lineno else '') + t + ('. ' + h if h else '')
