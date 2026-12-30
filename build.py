import re, pathlib
src = pathlib.Path(__file__).parent / "src"
data = "\n".join((src / f).read_text(encoding="utf-8") for f in ["data-bio.js","data-che.js","data-fiz1.js","data-fiz2.js","data-links.js","data-video.js","m2-fiz1.js","m2-fiz2.js","m2-che.js","m2-bio.js","m3-fiz1.js","m3-fiz2.js","m3-che.js","m3-bio.js","m23-links.js","m23-video.js"])
data += "\n" + "\n".join(f.read_text(encoding="utf-8") for f in sorted((src / "learn").glob("*.js")))
html = (src / "app.html").read_text(encoding="utf-8")
assert "/*DATA*/" in html
out = html.replace("/*DATA*/", data)
cyr = sorted(set(re.findall(r"[\u0400-\u04FF]", out)))
assert not cyr, f"Cyrillic characters found: {cyr}"
(pathlib.Path(__file__).parent / "GMT-gidas.html").write_text(out, encoding="utf-8")
(pathlib.Path(__file__).parent / "index.html").write_text(out, encoding="utf-8")  # GitHub Pages entry
print("built", len(out)//1024, "KB")
