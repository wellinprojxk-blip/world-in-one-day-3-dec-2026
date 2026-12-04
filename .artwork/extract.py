import re, pathlib
p = pathlib.Path('poster.html'); t = p.read_text()
start = t.index("const ART = [")
end = t.index("\n];\n\n/* ============ STORY DATA")
block = t[start+len("const ART = ["):end]
parts = re.split(r"(?=/\* \d\d — )", block)
parts = [x.strip().rstrip(',').strip() for x in parts if x.strip()]
print(len(parts))
for i, s in enumerate(parts, 1):
    pathlib.Path(f'.artwork/s{i:02d}.js').write_text(s + "\n")
