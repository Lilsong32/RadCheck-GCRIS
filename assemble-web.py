"""Refresh the three shared sections of the installable public userscript."""
from pathlib import Path
import sys

base = Path(__file__).resolve().parent
def read(path):
    return (base / path).read_text(encoding="utf-8-sig")

target = base / "RadCheck-Viewer.user.js"
original = read(target)
script = original
for start, end, source, stop in [
    ("// lexicon-v4:start", "const palette=", "Core.js", "function runLocal("),
    ("function languageProfile()", "const weekly=", "language.js", "function learnLocal("),
    ("const choiceKey=", "function drawWeekly(", "web-memory.js", None),
]:
    text = read(source)
    if script.count(start) != 1 or script.count(end) != 1 or text.count(start) != 1:
        raise ValueError(f"Unexpected markers in {source}")
    section = text[text.index(start):text.index(stop) if stop else None]
    left, right = script.index(start), script.index(end)
    if right <= left:
        raise ValueError("Invalid section order")
    script = script[:left] + section.rstrip() + "\n\n" + script[right:]
if "--check" in sys.argv:
    if script != original:
        raise SystemExit("Regenerate RadCheck-Viewer.user.js with python assemble-web.py")
else:
    target.write_text(script, encoding="utf-8", newline="\n")
