#!/usr/bin/env python3
"""Flag code identifiers that reached the clean room's reference model without coming through its inputs.

Usage: check-leak.py <report-folder> <codebase-root> <area-file>...

An identifier is suspect when it is distinctive (camelCase, PascalCase with an inner capital, or
snake_case), appears in the area's real code, appears in the reference model, and appears in none
of the clean room's inputs (2-requirements-clean.md, issue-titles.txt). Generic words still show
up; read the list, do not treat a non-empty list as proof of a leak or an empty one as proof of none.
"""
import os, re, sys

ID = re.compile(r"\b[A-Za-z_][A-Za-z0-9_]{3,}\b")
DISTINCT = re.compile(r"[a-z][A-Z]|_")
BUILTINS = set("""ReturnType Partial Readonly Record Promise Array Object String Number Boolean Error Map Set
encodeURIComponent decodeURIComponent endsWith startsWith flatMap forEach fromEntries isArray toString
toISOString getTime setTimeout clearTimeout padStart indexOf lastIndexOf toLowerCase toUpperCase
JSON parse stringify hasOwnProperty""".split())


def ids(paths):
    out = set()
    for p in paths:
        if os.path.exists(p):
            out |= {t for t in ID.findall(open(p, errors="ignore").read()) if DISTINCT.search(t)}
    return out


def main():
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    report, root, area = sys.argv[1], sys.argv[2], sys.argv[3:]
    code = ids(os.path.join(root, f) for f in area)
    inputs = ids(os.path.join(report, f) for f in ("2-requirements-clean.md", "issue-titles.txt"))
    ref = []
    for d, _, fs in os.walk(os.path.join(report, "4-reference")):
        ref += [os.path.join(d, f) for f in fs if f.endswith((".ts", ".tsx", ".js", ".mjs"))]
    suspect = sorted((ids(ref) & code) - inputs - BUILTINS)
    print(f"{len(suspect)} identifiers in both the reference model and the area code, absent from the clean room's inputs:")
    for t in suspect:
        print(" ", t)


if __name__ == "__main__":
    main()
