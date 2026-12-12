"""Executes a fresh lesson example inside the PyScript worker."""

import io
import reprlib
import json
import sys
import traceback
from contextlib import redirect_stderr, redirect_stdout
from pyscript import sync


class OutputBuffer(io.StringIO):
    limit = 12_000
    truncated = False

    def write(self, text):
        remaining = self.limit - self.tell()
        if len(text) > remaining:
            self.truncated = True
        if remaining > 0:
            super().write(text[:remaining])
        return len(text)


def run_example(source, input_data="", trace=False):
    output = OutputBuffer()
    error = ""
    filename = "<пример>"

    steps = []
    previous_trace = sys.gettrace()

    def record(frame, event, arg):
        if frame.f_code.co_filename != filename:
            return None
        if (event == "line" or (event == "return" and frame.f_code.co_name == "<module>")) and len(steps) < 201:
            values = {}
            for name, value in frame.f_locals.items():
                if not name.startswith("__"):
                    values[name] = reprlib.repr(value)
                if len(values) >= 20:
                    break
            steps.append({"line": frame.f_lineno if event == "line" else None, "values": values,
                          "output": output.getvalue()[:1500]})
        return record

    previous_stdin = sys.stdin
    try:
        sys.stdin = io.StringIO(input_data)
        with redirect_stdout(output), redirect_stderr(output):
            if trace:
                sys.settrace(record)
            exec(compile(source, filename, "exec"), {"__name__": "__main__"})
    except BaseException as exc:
        frames = traceback.extract_tb(exc.__traceback__)
        lines = [frame.lineno for frame in frames if frame.filename == filename]
        location = f"Строка {lines[-1]}\n" if lines else ""
        if isinstance(exc, EOFError):
            error = location + "Недостаточно входных данных. Добавьте строку для каждого вызова input()."
        else:
            error = location + "".join(traceback.format_exception_only(exc)).strip()
    finally:
        if trace:
            sys.settrace(previous_trace)
        sys.stdin = previous_stdin

    text = output.getvalue().rstrip("\n")
    if output.truncated:
        text += "\n… вывод сокращён"
    return json.dumps({"output": text, "error": error, "steps": steps}, ensure_ascii=False)


sync.run_example = run_example
