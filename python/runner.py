"""Executes a fresh lesson example inside the PyScript worker."""

import io
import json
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


def run_example(source):
    output = OutputBuffer()
    error = ""
    filename = "<пример>"

    try:
        with redirect_stdout(output), redirect_stderr(output):
            exec(compile(source, filename, "exec"), {"__name__": "__main__"})
    except BaseException as exc:
        frames = traceback.extract_tb(exc.__traceback__)
        lines = [frame.lineno for frame in frames if frame.filename == filename]
        location = f"Строка {lines[-1]}\n" if lines else ""
        error = location + "".join(traceback.format_exception_only(exc)).strip()

    text = output.getvalue().rstrip("\n")
    if output.truncated:
        text += "\n… вывод сокращён"
    return json.dumps({"output": text, "error": error}, ensure_ascii=False)


sync.run_example = run_example
