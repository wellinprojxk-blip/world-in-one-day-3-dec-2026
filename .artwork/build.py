import pathlib
root = pathlib.Path('.')
poster = (root/'poster.html').read_text()
helpers = (root/'.artwork/helpers.js').read_text().rstrip()
scenes = [(root/f'.artwork/s{i:02d}.js').read_text().strip().rstrip(',') for i in range(1,14)]
block = ("/* ============ ARTWORK — rich drawn scenes, saturated colour, wide 320×160 ============ */\n"
         + helpers + "\n\nconst ART = [\n" + ",\n\n".join(scenes) + "\n];\n\n")
a = poster.index("/* ============ ARTWORK")
b = poster.index("/* ============ STORY DATA")
poster = poster[:a] + block + poster[b:]
(root/'poster.html').write_text(poster)
print("assembled", len(poster))
