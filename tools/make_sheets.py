"""Pack the page's animation frames into sprite sheets (15 Nov 2026).

Why: from Kampala each file from GitHub takes about a second to start, and the page used about 450 single frames,
so the spray, bottle and notes arrived a minute or more late. 12 sheets replace them.

(19 Dec 2026) The 8 bottle sheets (sheet-b*, sheet-ob*) are retired to archive/img: the pages no longer draw the 3D bottle
frames, so this now builds only the mist and mask sheets.

Needs the single frames (from the render pipeline) in img/k8 (w_ mist, m_ masks). Writes img/sheet-k8-*.webp. Run from the
site-flow folder:
    python tools/make_sheets.py
Mist is stored at half size in 3 sheets of 50 (10 per row); masks at half size in one sheet (15 per row).
"""
from PIL import Image
import glob

D = "img"
ws = sorted(glob.glob(f"{D}/k8/w_*.webp"))
for s in range(3):
    sh = Image.new("RGB", (10 * 427, 5 * 240))
    for k, f in enumerate(ws[s * 50:(s + 1) * 50]):
        sh.paste(Image.open(f).convert("RGB").resize((427, 240), Image.LANCZOS), ((k % 10) * 427, (k // 10) * 240))
    sh.save(f"{D}/sheet-k8-w{s}.webp", "WEBP", quality=85, method=6); print("mist", s)
ms = sorted(glob.glob(f"{D}/k8/m_*.webp"))
if ms:
    sh = Image.new("RGBA", (15 * 214, 5 * 240), (0, 0, 0, 0))
    for k, f in enumerate(ms): sh.paste(Image.open(f).convert("RGBA").resize((214, 240), Image.LANCZOS), ((k % 15) * 214, (k // 15) * 240))
    sh.save(f"{D}/sheet-k8-m.webp", "WEBP", lossless=True, method=6); print("masks")
