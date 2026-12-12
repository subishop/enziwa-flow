"""Build the ENZIWA site pages (12 Dec 2026).

The site is a set of small pages that share assets/site.css + site.js (bar, menu, footer, call to action) and, for Home, the
collection and the scent pages, assets/scenes.css + scenes.js (the scene engine). Run this after changing the menu, a scent's
name or notes in assets/scenes.js, or any file in assets/ (bump V so visitors get the new files):

    python tools/build_pages.py

It writes in full: index.html (Home), collection/, scents/<slug>/ (one per scent), and the redirect pages quiz/, privacy.html and
terms.html. It refreshes only the marked blocks (<!--site:head-->, <!--site:menu-->, <!--site:js-->) in pages with their own
content: about/, find-your-scent/ (the quiz), privacy/ and terms/. Every link is relative, so the site works under
subishop.github.io/enziwa-flow/ and at the root of houseofenziwa.com alike. These addresses are permanent: never rename them.
"""
import os
import re
import html
import json

V = "6"   # cache tag for every file in assets/; bump it whenever one of them changes
HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)

SLUGS = ["tamu-orchard", "velvet-zawadi", "ruby-oba", "oud-panga", "omeya-dew", "timbila-truffle-royale", "sabo-silk"]
ROBOTS = '<meta name="robots" content="noindex">'   # test site: take this out at launch
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">')
SOCIAL = [("Instagram", "https://www.instagram.com/houseofenziwa"), ("TikTok", "https://www.tiktok.com/@houseofenziwa"),
          ("Facebook", "https://www.facebook.com/profile.php?id=61597218041266"), ("YouTube", "https://www.youtube.com/@houseofenziwa"),
          ("X", "https://x.com/houseofenziwa"), ("Pinterest", "https://www.pinterest.com/houseofenziwa/"),
          ("Threads", "https://www.threads.com/@houseofenziwa")]
WA_Q = "https://wa.me/256773344075?text=Hi%20ENZIWA%2C%20I%20have%20a%20question."


def esc(s):
    return html.escape(s, quote=True)


def scents():
    """name, number, notes and words for each scent, read from the engine's own data so there is one source"""
    js = open(os.path.join(SITE, "assets", "scenes.js"), encoding="utf-8").read()
    out = []
    for m in re.finditer(r'\{n:(\d+),name:"([^"]+)",top:\[([^\]]*)\],heart:\[([^\]]*)\],base:\[([^\]]*)\],\s*desc:"((?:[^"\\]|\\.)*)"', js):
        lst = lambda s: [x.strip().strip('"') for x in s.split(",") if x.strip()]
        out.append({"n": int(m.group(1)), "name": m.group(2), "top": lst(m.group(3)), "heart": lst(m.group(4)),
                    "base": lst(m.group(5)), "desc": json.loads('"' + m.group(6) + '"')})
    assert len(out) == len(SLUGS), len(out)
    for s, slug in zip(out, SLUGS):
        s["slug"] = slug
    return out


_S = None


def scent_list():
    global _S
    if _S is None:
        _S = scents()
    return _S


def menu(p, here):
    """the top bar and the side menu that slides in from the right (which is also the footer).
    p: the way back to the site root from this page; here: which page this is (a scent's slug on scent pages)"""
    home = p or "./"
    def cur(k):
        return ' aria-current="page"' if k == here else ""
    soc = "".join('<a href="%s" target="_blank" rel="noopener">%s</a>' % (u, n) for n, u in SOCIAL)
    sc = "".join(f'<li><a href="{p}scents/{s["slug"]}/"{cur(s["slug"])}><span class="m-n">{s["n"]}</span><span class="m-nm">{esc(s["name"])}</span></a></li>'
                 for s in sorted(scent_list(), key=lambda s: s["n"]))
    return f'''<header id="topbar">
  <a class="tb-logo" href="{home}" aria-label="ENZIWA home"><i></i></a>
  <div class="tb-right">
    <nav class="tb-links" aria-label="Main"><a href="{p}collection/"{cur("collection")}>The Collection</a><a href="{p}find-your-scent/"{cur("quiz")}>Find Your Scent</a><a href="{p}about/"{cur("about")}>About</a></nav>
    <button type="button" class="tb-burger" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><i></i><i></i><i></i></button>
  </div>
</header>
<div id="menu" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true" hidden>
  <div class="m-dim" id="menuDim"></div>
  <div class="m-panel">
    <div class="m-top"><a class="m-logo" href="{home}" aria-label="ENZIWA home"><i></i></a><button type="button" class="m-x" id="menuX" aria-label="Close menu"><i></i><i></i></button></div>
    <nav class="m-body" aria-label="Pages">
      <div class="m-g m-col"><h2 class="m-h">The Collection</h2><ul class="m-scents">{sc}</ul></div>
      <div class="m-g m-pages"><a href="{p}find-your-scent/"{cur("quiz")}>Find Your Scent</a></div>
      <div class="m-g m-pages"><a href="{p}about/"{cur("about")}>About</a></div>
      <footer class="m-g m-contact"><h2 class="m-h">Contact</h2>
        <p class="m-lines"><a href="mailto:contact@houseofenziwa.com">contact@houseofenziwa.com</a><a href="{WA_Q}" target="_blank" rel="noopener">WhatsApp +256 773 344075</a><span>Kampala, Uganda</span></p>
        <p class="m-row m-soc">{soc}</p>
        <p class="m-row m-legal"><a href="{p}privacy/"{cur("privacy")}>Privacy Policy</a><a href="{p}terms/"{cur("terms")}>Terms</a><span>&copy; 2026 ENZIWA</span></p>
      </footer>
    </nav>
  </div>
</div>'''


def experience(p, page, title, desc, hidden, slug=None, here=None, extra_head=""):
    attrs = f' data-page="{page}"' + (f' data-scent="{slug}"' if slug else "")
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
{ROBOTS}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
{extra_head}{FONTS}
<link rel="stylesheet" href="{p}assets/scenes.css?v={V}">
<link rel="stylesheet" href="{p}assets/site.css?v={V}">
</head>
<body{attrs}>
{hidden}
{menu(p, here)}
<script src="{p}assets/site.js?v={V}"></script>
<script src="{p}assets/scenes.js?v={V}"></script>
</body>
</html>
'''


def redirect(target, title, label):
    t = esc(target)
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
{ROBOTS}
<title>{esc(title)}</title>
<script>location.replace("{target}"+location.search+location.hash);</script>
<meta http-equiv="refresh" content="0; url={t}">
<link rel="canonical" href="{t}">
</head>
<body><p><a href="{t}">{esc(label)}</a></p></body>
</html>
'''


def write(rel, text):
    path = os.path.join(SITE, *rel.split("/"))
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    print("wrote", rel, len(text))


def refresh(rel, here, head):
    """swap the marked blocks in a page that has its own content"""
    path = os.path.join(SITE, *rel.split("/"))
    t = open(path, encoding="utf-8").read()
    p = "../" * rel.count("/")
    blocks = {"head": head.format(p=p, V=V),
              "menu": menu(p, here),
              "js": f'<script src="{p}assets/site.js?v={V}"></script>'}
    for k, v in blocks.items():
        a, b = f"<!--site:{k}-->", f"<!--/site:{k}-->"
        assert t.count(a) == 1 and t.count(b) == 1, (rel, k)
        i, j = t.index(a) + len(a), t.index(b)
        t = t[:i] + "\n" + v + "\n" + t[j:]
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(t)
    print("refreshed", rel)


def main():
    S = scents()
    # Home: an old link such as /#13 (sent in WhatsApp messages) goes to that scent's own page
    hashmap = ",".join('%d:"%s"' % (s["n"], s["slug"]) for s in S)
    home_head = ('<script>(function(){var m=(location.hash||"").match(/^#(\\d+)/),S={' + hashmap +
                 '};if(m&&S[m[1]])location.replace("scents/"+S[m[1]]+"/");})();</script>\n')
    write("index.html", experience(
        "", "home", "ENZIWA | African Artisan Perfume, Kampala",
        "ENZIWA is an artisan perfume house in Kampala, Uganda. Seven scents, each mixed by hand, given a number and a name, and made to smell expensive all day.",
        '<h1 class="vh">ENZIWA, African artisan perfume from Kampala</h1>\n<p class="vh">Smell expensive all day. Seven hand mixed scents, unisex eau de parfum.</p>',
        here="home", extra_head=home_head))
    write("collection/index.html", experience(
        "../", "collection", "The Collection | ENZIWA",
        "The ENZIWA collection: seven artisan perfumes from Kampala, each with its own number, name and scene. " +
        ", ".join(f'{s["name"]} No. {s["n"]}' for s in S) + ".",
        '<h1 class="vh">The ENZIWA collection</h1>\n<p class="vh">' + esc(", ".join(f'{s["name"]}, No. {s["n"]}' for s in S)) + '.</p>',
        here="collection"))
    for s in S:
        notes = f'Top notes {", ".join(s["top"]).lower()}. Heart {", ".join(s["heart"]).lower()}. Base {", ".join(s["base"]).lower()}.'
        first = re.split(r"(?<=[.!?])\s", s["desc"])[0]
        write(f'scents/{s["slug"]}/index.html', experience(
            "../../", "scent", f'{s["name"]}, No. {s["n"]} | ENZIWA',
            f'{s["name"]}, ENZIWA No. {s["n"]}. {first} {notes}',
            f'<h1 class="vh">{esc(s["name"])}, ENZIWA No. {s["n"]}: {esc(notes)}</h1>\n<p class="vh">{esc(s["desc"])}</p>',
            slug=s["slug"], here=s["slug"]))
    write("quiz/index.html", redirect("../find-your-scent/", "Find your scent | ENZIWA", "Find your scent"))
    write("privacy.html", redirect("privacy/", "Privacy Policy | ENZIWA", "Privacy Policy"))
    write("terms.html", redirect("terms/", "Terms | ENZIWA", "Terms"))
    site_css = '<link rel="stylesheet" href="{p}assets/site.css?v={V}">'
    refresh("about/index.html", "about", '<link rel="stylesheet" href="{p}assets/scenes.css?v={V}">\n' + site_css)
    refresh("find-your-scent/index.html", "quiz", site_css)
    refresh("privacy/index.html", "privacy", site_css)
    refresh("terms/index.html", "terms", site_css)


if __name__ == "__main__":
    main()
