#!/usr/bin/env python3
"""Run every browser test against dist/index.html and print a summary.

Setup once:   pip install -r requirements.txt && python3 -m playwright install chromium
Run:          python3 tests/run_all.py
"""
import re
import subprocess
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
SUITES = sorted(p.name for p in HERE.glob("test_*.py"))
RUNS = [(s, []) for s in SUITES] + [("test_walkthrough.py", ["m"])]

# A suite fails on a crash, a page error, an action that should have been blocked, or a screen that failed to render.
BAD = [re.compile(r"Traceback"), re.compile(r"ERRS \[(?!\]).+"), re.compile(r"errors: \[(?!\]).+"),
       re.compile(r"^CHANGED ", re.M), re.compile(r"^FAIL ", re.M)]


def main() -> int:
    failed = 0
    print(f"{'Suite':45} {'Result':8} Time")
    for name, args in RUNS:
        t0 = time.time()
        r = subprocess.run([sys.executable, str(HERE / name), *args], capture_output=True, text=True, cwd=HERE)
        out = r.stdout + r.stderr
        ok = r.returncode == 0 and not any(b.search(out) for b in BAD)
        failed += not ok
        label = name + (" (phone)" if args else "")
        print(f"{label:45} {'PASS' if ok else 'FAIL':8} {time.time() - t0:4.0f}s")
        if not ok:
            print("   " + "\n   ".join(out.strip().splitlines()[-8:]))
    print(f"\n{len(RUNS) - failed} of {len(RUNS)} passed")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
