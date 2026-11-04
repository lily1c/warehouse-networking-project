"""Measure ten real inventory requests. Run from the Mac against the guest URL."""
import argparse
import json
from pathlib import Path
import time
import urllib.error
import urllib.request

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("url")
args = parser.parse_args()
expected = (Path(__file__).parent / "index.html").read_bytes()
results = []
for number in range(1, 11):
    start = time.perf_counter()
    try:
        with urllib.request.urlopen(args.url, timeout=2) as response:
            body = response.read()
            status = response.status
        seconds = time.perf_counter() - start
        results.append(dict(request=number, status=status, seconds=round(seconds, 6),
                            content_matches=body == expected,
                            passed=status == 200 and body == expected and seconds <= 2))
    except (OSError, urllib.error.URLError) as error:
        results.append(dict(request=number, passed=False, error=str(error)))
print(json.dumps(dict(url=args.url, results=results), indent=2))
raise SystemExit(0 if all(r["passed"] for r in results) else 1)
