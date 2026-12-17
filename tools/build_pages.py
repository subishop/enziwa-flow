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

GV = "43"   # cache tag for the grid files (assets/grid.js and grid.css) only
V = "64"   # cache tag for every file in assets/; bump it whenever one of them changes
HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)

SLUGS = ["tamu-orchard", "velvet-zawadi", "ruby-oba", "oud-panga", "omeya-dew", "timbila-truffle-royale", "sabo-silk"]
ROBOTS = '<meta name="theme-color" content="#11699D">'   # live since 17 Dec 2026, so search engines may list the pages (the GitHub copy hides itself, see site.js)
HIDE = '<meta name="robots" content="noindex">'          # for the small redirect pages only
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600;700&display=swap" rel="stylesheet">')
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
    """the top bar (MENU on the left, the small logo centred, 13 Dec 2026) and the side menu that slides in from the left (which is also the footer).
    p: the way back to the site root from this page; here: which page this is (a scent's slug on scent pages)"""
    home = p or "./"
    def cur(k):
        return ' aria-current="page"' if k == here else ""
    soc = "".join('<a href="%s" target="_blank" rel="noopener">%s</a>' % (u, n) for n, u in SOCIAL)
    sc = "".join(f'<li><a href="{p}scents/{s["slug"]}/"{cur(s["slug"])}><span class="m-n">{s["n"]}</span><span class="m-nm">{esc(s["name"])}</span></a></li>'
                 for s in sorted(scent_list(), key=lambda s: s["n"]))
    return f'''<header id="topbar">
  <button type="button" class="tb-menu" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span class="tb-burger" aria-hidden="true"><i></i><i></i><i></i></span><span class="tb-word" aria-hidden="true">Menu</span></button>
  <a class="tb-logo" href="{home}" aria-label="ENZIWA home"><i></i></a>
  <a class="tb-tel" href="tel:+256773344075" aria-label="Call ENZIWA on +256 773 344 075">+256 773 344 075</a>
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
        <p class="m-lines"><a href="mailto:contact@houseofenziwa.com">contact@houseofenziwa.com</a><a href="{WA_Q}" target="_blank" rel="noopener">WhatsApp +256 773 344 075</a><span>Kampala, Uganda</span></p>
        <p class="m-row m-soc">{soc}</p>
        <p class="m-row m-legal"><a href="{p}privacy/"{cur("privacy")}>Privacy Policy</a><a href="{p}terms/"{cur("terms")}>Terms</a><span>&copy; 2026 ENZIWA</span></p>
      </footer>
    </nav>
  </div>
</div>'''


BOTTLE_W, BOTTLE_H = 377, 633   # the cut-out bottle pictures (set when they are made)
WALL_ORDER = ["omeya-dew", "oud-panga", "sabo-silk", "velvet-zawadi", "tamu-orchard", "ruby-oba", "timbila-truffle-royale"]
WALL_X = [(0.0648, 0.1602), (0.1940, 0.2894), (0.3236, 0.4185), (0.4528, 0.5477), (0.5815, 0.6769), (0.7106, 0.8060), (0.8398, 0.9352)]
GRID_ORDER = ["omeya-dew", "oud-panga", "sabo-silk", "velvet-zawadi", "tamu-orchard", "ruby-oba", "timbila-truffle-royale"]


def grid(p, tag, page=False):
    """The Collection grid (13 Dec 2026): one block of markup, used on Home (under the hero) and on collection/. p: way back to the root.
    The look is assets/grid.css, the tap is assets/grid.js."""
    # (14 Dec 2026, TJ) layered: the engraved board is the background (img/collection-board.webp), the title is live text styled as an
    # engraving, and each bottle is its own see-through cut-out (img/collection-bottle-SLUG.webp) floating in front of the board,
    # so the page decides the arrangement and size (a row on laptops, Omeya Dew alone then pairs on phones).
    by = {s["slug"]: s for s in scent_list()}
    li = "".join(f'<li><a class="tile" href="{p}scents/{k}/"><span class="t-b"><img class="t-bottle" src="{p}img/collection-bottle-{k}.webp?v={GV}" '
                 f'alt="{esc(by[k]["name"])}" width="{BOTTLE_W}" height="{BOTTLE_H}" decoding="async">'
                 f'<img class="t-cap" src="{p}img/collection-cap.webp?v={GV}" alt="" aria-hidden="true" width="320" height="414" decoding="async"></span>'
                 f'<span class="t-name">{esc(by[k]["name"])}</span></a></li>' for k in WALL_ORDER)
    return (f'<section class="grid-sec wall{" page" if page else ""}" id="collection" aria-labelledby="gridH">'
            f'<{tag} class="g-h" id="gridH">The Collection</{tag}><ul class="g-row">{li}</ul></section>')


LIVE = "https://houseofenziwa.com/"
PRICE = 100000   # Ush for a 50 ml bottle. Also on the terms page, the pop-ups and the home page bottle


def seo(p, path, title, desc, share, product=None):
    """what search engines and link previews read (17 Dec 2026): icon, the page's one true address, share picture, and who or what it is.
    Share pictures are jpg on purpose, WhatsApp and Facebook do not reliably show webp. "UGX" is the code search engines need, visitors never see it."""
    url, img = LIVE + path, f"{LIVE}assets/share-{share}.jpg"
    org = {"@type": "Organization", "@id": LIVE + "#enziwa", "name": "ENZIWA", "alternateName": "House of Enziwa", "url": LIVE, "logo": LIVE + "assets/icon-512.png",
           "email": "contact@houseofenziwa.com", "telephone": "+256773344075", "address": {"@type": "PostalAddress", "addressLocality": "Kampala", "addressCountry": "UG"},
           "sameAs": [u for _, u in SOCIAL]}
    graph = [org]
    if path == "":
        graph.append({"@type": "WebSite", "name": "ENZIWA", "url": LIVE, "publisher": {"@id": LIVE + "#enziwa"}})
    if product:
        s = product
        graph.append({"@type": "Product", "name": f'ENZIWA {s["name"]}', "description": s["desc"], "image": [img, f'{LIVE}img/scent-bottle-{s["slug"]}.webp'],
                      "category": "Unisex eau de parfum", "size": "50 ml", "brand": {"@type": "Brand", "name": "ENZIWA"}, "url": url,
                      "offers": {"@type": "Offer", "price": PRICE, "priceCurrency": "UGX", "url": url, "seller": {"@id": LIVE + "#enziwa"}}})
    data = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False).replace("</", "<\\/")
    return f'''<link rel="icon" href="{p}favicon.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="512x512" href="{p}assets/icon-512.png"><link rel="apple-touch-icon" href="{p}assets/icon-180.png">
<link rel="canonical" href="{url}">
<meta property="og:type" content="{'product' if product else 'website'}"><meta property="og:site_name" content="ENZIWA"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{esc(title)}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{data}</script>
'''


def experience(p, page, title, desc, hidden, slug=None, here=None, extra_head="", after="", scenes=True):
    grid_css = f'<link rel="stylesheet" href="{p}assets/grid.css?v={GV}">\n' if after else ""
    grid_js = f'<script src="{p}assets/grid.js?v={GV}"></script>\n' if after else ""
    path = {"home": "", "collection": "collection/"}.get(page, f"scents/{slug}/")
    attrs = f' data-page="{page}"' + (f' data-scent="{slug}"' if slug else "")
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
{ROBOTS}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
{extra_head}{seo(p, path, title, desc, slug or page, next((s for s in scent_list() if s['slug'] == slug), None))}{FONTS}
{'<link rel="stylesheet" href="' + p + 'assets/scenes.css?v=' + V + '">' if scenes else ''}
<link rel="stylesheet" href="{p}assets/site.css?v={V}">
{grid_css}</head>
<body{attrs}>
{hidden}
{menu(p, here)}
{after}
<script src="{p}assets/site.js?v={V}"></script>
{'<script src="' + p + 'assets/scenes.js?v=' + V + '"></script>' if scenes else ''}
{grid_js}</body>
</html>
'''


def redirect(target, title, label):
    t = esc(target)
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
{HIDE}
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


def refresh(rel, here, head, title, desc, share, own_desc=False):
    """swap the marked blocks in a page that has its own content"""
    path = os.path.join(SITE, *rel.split("/"))
    t = open(path, encoding="utf-8").read()
    p = "../" * rel.count("/")
    blocks = {"head": head.format(p=p, V=V) + "\n" + ("" if own_desc else f'<meta name="description" content="{esc(desc)}">\n') + seo(p, rel[:-10], title, desc, share).rstrip(),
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
        here="home", extra_head=home_head, after=grid("", "h2")))
    write("collection/index.html", experience(
        "../", "collection", "The Collection | ENZIWA",
        "The ENZIWA collection: seven artisan perfumes from Kampala, each with its own number, name and scene. " +
        ", ".join(f'{s["name"]} No. {s["n"]}' for s in S) + ".",
        '', here="collection", after=grid("../", "h1", page=True), scenes=False))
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
    refresh("about/index.html", "about", '<link rel="stylesheet" href="{p}assets/scenes.css?v={V}">\n' + site_css,
            "About | ENZIWA", "ENZIWA is Kampala's own perfume house. Every scent is mixed and bottled by hand in Kampala, telling our own fragrance story.", "about", own_desc=True)
    refresh("find-your-scent/index.html", "quiz", site_css, "Find the ENZIWA scent that suits you best",
            "Answer five quick questions and find out which of our 7 African artisan perfumes suits you best. Then smell all 7 for free in Kampala.", "quiz")
    refresh("privacy/index.html", "privacy", site_css, "Privacy policy, ENZIWA", "How ENZIWA, the artisan perfume house in Kampala, uses and looks after your information.", "home")
    refresh("terms/index.html", "terms", site_css, "Terms, ENZIWA", "Prices, payment, delivery and returns for ENZIWA perfumes in Kampala, Uganda.", "home")
    pages = ["", "find-your-scent/", "collection/"] + [f'scents/{s["slug"]}/' for s in S] + ["about/", "privacy/", "terms/"]
    write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"<url><loc>{LIVE}{x}</loc></url>\n" for x in pages) + "</urlset>\n")
    write("robots.txt", f"User-agent: *\nDisallow: /desk\nDisallow: /api/\nDisallow: /stop\n\nSitemap: {LIVE}sitemap.xml\n")


if __name__ == "__main__":
    main()
