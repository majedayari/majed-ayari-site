"""Génère une image Open Graph 1200x630 par page, à partir du site compilé (out/).

Usage : npm run build, puis python -X utf8 scripts/og-images.py, puis npm run build.
Les images vont dans public/og/ ; lib/og.ts retombe sur accueil.png si une page n'a pas la sienne.
"""
import html, io, os, re, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT, DEST = ROOT / "out", ROOT / "public" / "og"
CHROME = os.environ.get("CHROME", r"C:\Program Files\Google\Chrome\Application\chrome.exe")
FONTS = (ROOT / "public" / "fonts").as_uri()
PHOTO = (ROOT / "public" / "majed-ayari.jpg").as_uri()

TPL = """<!doctype html><meta charset="utf-8"><style>
@font-face{{font-family:Lexend;src:url({f}/lexend-latin.woff2);font-weight:100 900}}
@font-face{{font-family:Plex;src:url({f}/ibm-plex-mono-600-latin.woff2);font-weight:600}}
*{{margin:0;box-sizing:border-box}}
body{{width:1200px;height:630px;background:#191919;color:#efefef;font-family:Lexend;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;border-bottom:14px solid #FFC83D}}
.k{{font-family:Plex;font-weight:600;font-size:22px;letter-spacing:.08em;text-transform:uppercase;color:#5B8CFF}}
h1{{font-weight:800;font-size:{size}px;line-height:1.04;letter-spacing:-.03em;text-transform:uppercase;max-width:1056px}}
.b{{display:flex;align-items:center;gap:22px}}
.b img{{width:84px;height:84px;border-radius:6px;filter:grayscale(1);border:3px solid #FFC83D}}
.n{{font-weight:800;font-size:30px;text-transform:uppercase;letter-spacing:-.02em}}
.n span{{color:#FFC83D}}
.u{{font-family:Plex;font-weight:600;font-size:20px;color:#a8a8a8;margin-top:4px}}
</style><div class="k">{kicker}</div><h1>{title}</h1>
<div class="b"><img src="{photo}"><div><div class="n">Majed <span>Ayari</span></div><div class="u">majed-ayari.com</div></div></div>"""

def meta(doc, prop):
    m = re.search(r'<meta property="%s" content="([^"]*)"' % prop, doc)
    return html.unescape(m.group(1)) if m else ""

def main():
    DEST.mkdir(parents=True, exist_ok=True)
    only = sys.argv[1] if len(sys.argv) > 1 else None  # ex. "accueil" ou "services--seo"
    pages = [p for p in sorted(OUT.rglob("index.html")) if p.parent.name != "404"]
    n = 0
    with tempfile.TemporaryDirectory() as tmp:
        for p in pages:
            doc = p.read_text(encoding="utf-8")
            rel = p.parent.relative_to(OUT).as_posix()
            slug = "accueil" if rel == "." else rel.replace("/", "--")
            if only and slug != only:
                continue
            title = re.sub(r"\s*·\s*Majed Ayari\s*$", "", meta(doc, "og:title")) or "Majed Ayari"
            if rel == ".":
                title = "Consultant marketing digital, SEO et Google Ads"
            kicker = "SEO · GEO · Google Ads · Meta Ads" if rel == "." else rel.split("/")[0].replace("-", " ")
            size = 84 if len(title) <= 38 else 70 if len(title) <= 60 else 56 if len(title) <= 90 else 46
            src = Path(tmp) / "p.html"
            src.write_text(TPL.format(f=FONTS, photo=PHOTO, size=size, kicker=html.escape(kicker), title=html.escape(title)), encoding="utf-8")
            shot = Path(tmp) / "p.png"
            subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--window-size=1200,630",
                            "--virtual-time-budget=2000", f"--screenshot={shot}", src.as_uri()],
                           check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            im = Image.open(shot).convert("RGB")
            if im.size != (1200, 630):
                im = im.crop((0, 0, 1200, 630)) if im.width >= 1200 and im.height >= 630 else im.resize((1200, 630))
            im.save(DEST / f"{slug}.png", optimize=True)
            n += 1
    print(n, "images")

if __name__ == "__main__":
    main()
