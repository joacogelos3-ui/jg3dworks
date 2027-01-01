"""Build the 3-language product pages from models.json and the existing catalog.
Run python3 catalog/fichas/build.py after updating the source or catalog navigation.
"""
import json, hashlib, struct
import runpy
if __package__:
    from . import recommend
else:
    import recommend
from html import escape
from pathlib import Path
import re
from urllib.parse import quote

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
SITE = "https://jg3dworks.com/"
MODELS = json.loads((HERE / "models.json").read_text())
ITEMS = json.loads((ROOT / "catalog/data.js").read_text().split("const CATALOG = ")[1].strip().rstrip(";"))
BY_SLUG = {p['s']:p for p in ITEMS}
FOLDERS = {"es":"es/productos/", "pt":"pt/produtos/", "en":"products/"}
LANG = {"es":"es", "pt":"pt-BR", "en":"en"}
LABELS = {
    "back": ["Volver al catálogo", "Voltar ao catálogo", "Back to catalog"],
    "copy": ["Copiar enlace", "Copiar link", "Copy link"],
    "done": ["Enlace copiado", "Link copiado", "Link copied"],
    "buy": ["Comprar en Cults3D", "Comprar no Cults3D", "Buy on Cults3D"],
    "file": ["archivo STL", "arquivo STL", "STL file"],
    "format": ["Descarga STL", "Download STL", "STL download"],

    "fit": ["Compatibilidad y ubicación", "Compatibilidade e posição", "Fitment and location"],
    "files": ["archivos STL", "arquivos STL", "STL files"],
    "digital": ["Descarga digital. No se envían piezas físicas.", "Download digital. Nenhuma peça física será enviada.", "Digital download only. No physical parts are shipped."],
    "ask": ["Consultar por WhatsApp", "Falar pelo WhatsApp", "Ask on WhatsApp"],
    "message": ["Hola JG3D, me interesa una variante de ", "Olá JG3D, gostaria de uma versão personalizada de ", "Hi JG3D, I’d like to ask about a custom version of "],
    "contents": ["Qué incluye la descarga", "O que vem no download", "What’s included"],
    "assembly": ["Montaje y fijación", "Montagem e fixação", "Assembly and hardware"],
    "options": ["Opciones de impresión", "Opções de impressão", "Print options"],
    "print": ["Parámetros de impresión", "Parâmetros de impressão", "Print settings"],
    "related": ["Diseños relacionados", "Projetos relacionados", "Related designs"],
    "prev": ["Foto anterior", "Foto anterior", "Previous photo"],
    "next": ["Foto siguiente", "Próxima foto", "Next photo"],
    "close": ["Cerrar", "Fechar", "Close"],
    "zoom": ["Ampliar foto", "Ampliar foto", "Enlarge photo"],
    "gallery": ["Fotos del diseño", "Fotos do projeto", "Design gallery"],
    "footer": ["Diseño automotriz · Archivos STL", "Design automotivo · Arquivos STL", "Automotive design · STL files"],
    "navhome": ["Inicio", "Início", "Home"]
}
ICONS = {
    "back":"M20 12H4m7-7-7 7 7 7",
    "link":"M10 13a4 4 0 0 0 6 0l4-4a4.24 4.24 0 0 0-6-6l-2 2 M14 11a4 4 0 0 0-6 0l-4 4a4.24 4.24 0 0 0 6 6l2-2",
    "prev":"M15 5l-7 7 7 7",
    "next":"M9 5l7 7-7 7",
    "out":"M5 19 19 5M6 5h13v13",
    "zoom":"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",
    "close":"M5 5l14 14M5 19 19 5",
    "file":"M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5",
    "download":"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
    "chat":"M21 11.5a9 9 0 0 1-13.2 8L3 21l1.4-4.8A9 9 0 1 1 21 11.5Zm-13 0h.1m3.9 0h.1m3.9 0h.1"
}
def icon(k):
    return f'<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="{ICONS[k]}"/></svg>'

def loc(v, lang):
    return v[list(FOLDERS).index(lang)] if isinstance(v,list) else v

def path(m, lang):
    return FOLDERS[lang] + loc(m.get("paths", m["slug"]), lang) + ".html"

def img_path(model, key):
    return "catalog/fichas/img/" + key + ".webp"

def photo_path(model, key):
    # Thumbnails stay lightweight. Use the exact upload for the stage and viewer.
    if "originalSha256" in model["source"]:
        ext = ".webp" if key in model["source"].get("webpOriginals", []) else ".png"
        if key in model["source"].get("jpegSizes", {}):
            ext = ".jpeg"
        if key in model["source"].get("gifOriginals", []):
            ext = ".gif"
        return "catalog/fichas/originals/" + key + ext
    return img_path(model, key)

def dimensions(model, key):
    if "originalSha256" not in model["source"]:
        return 516, 516
    if key in model["source"].get("jpegSizes", {}):
        return tuple(model["source"]["jpegSizes"][key])
    with (ROOT / photo_path(model, key)).open("rb") as png:
        header = png.read(30)
    if header[:6] in (b"GIF87a", b"GIF89a"):
        return struct.unpack("<HH", header[6:10])
    if header[:4] == b"RIFF" and header[8:16] == b"WEBPVP8X":
        return tuple(1 + int.from_bytes(header[i:i+3], "little") for i in (24, 27))
    if header[8:16] == b"WEBPVP8 " and header[23:26] == b"\x9d\x01\x2a":
        return tuple(v & 0x3fff for v in struct.unpack("<HH", header[26:30]))
    assert header.startswith(b"\x89PNG\r\n\x1a\n") and header[12:16] == b"IHDR"
    return struct.unpack(">II", header[16:24])

BY_KEY = {m["slug"]: m for m in MODELS}
RELATED = recommend.plan(MODELS, BY_SLUG)

def related_cards(model, lang):
    prefix = '../' * FOLDERS[lang].count('/')
    cards = []
    for key, reason in RELATED[model['slug']]:
        other = BY_KEY[key]
        url = Path(path(other,lang)).name
        cover = prefix + img_path(other, next(iter(other['images'])))
        label = escape(loc(list(recommend.LABELS[reason]),lang))
        name = escape(loc(other['short'],lang))
        tag = escape(loc(other['tag'],lang))
        cards.append(f"""<a class="p-other" href="{url}">
          <div class="p-other-photo"><img src="{cover}" alt="" width="280" height="280" loading="lazy" decoding="async"></div>
          <div class="p-other-text"><small>{label}</small><strong>{name}</strong><span>{tag}</span></div>
          <div class="p-other-foot"><b>US$ {other['price']:g}</b>{icon('out')}</div></a>""")
    return ''.join(cards)


def render(m,lang):
    def t(key):
        return escape(loc(LABELS[key],lang))
    def tr(v):
        return escape(loc(v,lang))
    def value(k):
        return tr(m[k])
    def image(key):
        return prefix + photo_path(m, key)
    def price(p):
        return 'US$ ' + str(p['price'])
    prefix = '../' * FOLDERS[lang].count('/')
    source = ROOT / 'catalogo.html'
    catalog = source.read_text()
    item = BY_SLUG[m['catalog']]
    assert item['u'].startswith('https://cults3d.com/')
    wa = 'https://wa.me/5493512147683?text=' + quote(loc(LABELS['message'],lang) + loc(m["title"],lang) + '.')
    # Keep the existing desktop and mobile nav, with links relative to the product directory.
    nav = re.search(r'<nav class="nav shell".*?</nav>',catalog,re.S)[0]
    footer = re.search(r'<footer class="footer shell".*?</footer>',catalog,re.S)[0]
    def links(html):
        html = html.replace('src="assets/', f'src="{prefix}assets/')
        html = html.replace('href="index.html',f'href="{prefix}index.html').replace('href="catalogo.html',f'href="{prefix}catalogo.html')
        html = re.sub(r'href="(?:#contacto|https://wa.me/[^"]+)"',f'href="{wa}"',html)
        html = html.replace('aria-label="JG3D inicio"',f'aria-label="JG3D {t("navhome")}"')
        def language_link(match):
            code, name, label = match.groups()
            active = ' class="active" aria-current="page"' if code == lang else ""
            return f'<a data-language="{code}" hreflang="{LANG[code]}" href="{prefix}{path(m,code)}" aria-label="{name}"{active}>{label}</a>'
        html = re.sub(r'<button type="button" data-language="(en|pt|es)" aria-label="([^"]+)">([^<]+)</button>',language_link,html)
        for es,pt,en in [
            ("Language selector","Seletor de idioma","Language selector"),
            ("Abrir JG3D.works en Instagram","Abrir JG3D.works no Instagram","Open JG3D.works on Instagram"),
            ("Bandera de Argentina","Bandeira da Argentina","Flag of Argentina"),
            ("Navegación principal","Navegação principal","Main navigation"),
            ("Catálogo","Catálogo","Catalog"), ("Diseños","Projetos","Designs"),
            ("Cómo funciona","Como funciona","How it works"),
            ("Pedir diseño","Solicitar projeto","Request a design"),
            ("MENÚ","MENU","MENU"), ("Preguntas frecuentes","Perguntas frequentes","Frequently asked questions"),
            ("Consultar por WhatsApp","Falar pelo WhatsApp","Contact us on WhatsApp")
        ]:
            html = html.replace(es,loc([es,pt,en],lang))
        if lang == "es":
            html = html.replace("Language selector", "Selector de idioma")
        return html
    nav = links(nav).replace('class="button compact"', 'class="button compact" target="_blank" rel="noopener noreferrer"')
    footer = re.sub('<p>.*?</p>',f'<p>{t("footer")}</p>',links(footer))
    alts = '\n  '.join(f'<link rel="alternate" hreflang="{LANG[l]}" href="{SITE}{path(m,l)}">' for l in FOLDERS)
    gallery = list(m['images'])
    first = gallery[0]
    caption = ''
    if m.get('showCaption'):
        caption = f'\n        <p class="p-caption" aria-live="polite">{tr(m["images"][first])}</p>'
    width, height = dimensions(m, first)
    thumbs = []
    for i,k in enumerate(gallery):
        assert (ROOT / img_path(m,k).split('?')[0]).exists()
        desc = tr(m['images'][k])
        thumbs.append(f'<button type="button" aria-pressed="{str(i==0).lower()}" aria-label="{i+1} · {desc}"><img src="{prefix}{img_path(m,k)}" data-full="{image(k)}" alt="{desc}" width="90" height="90"></button>')
    arrows = ''.join(f'<button class="p-icon {k}" aria-label="{t(k)}" data-shift="{step}">{icon(k)}</button>' for k,step in [('prev',-1),('next',1)])
    many = len(gallery) > 1
    if not many:
        arrows = ""
    file_label = value("downloadLabel") if m.get("downloadLabel") else (f'{m["files"]} {t("file" if m["files"] == 1 else "files")}' if m.get("files") else t("format"))
    specs = '\n        '.join(f'<div><dt>{tr(a)}</dt><dd>{tr(b)}</dd></div>' for a,b in m['specs'])
    printing = value("printing")
    facts = '\n        '.join(f'<details><summary>{t(k)}</summary><p>{v}</p></details>' for k,v in [('contents',value('contents')), ('fit' if m.get('fitting') else 'assembly',value('assembly')), ('options' if m.get('printOptions') else 'print',printing)])
    related = related_cards(m, lang)
    title = value("seo") if "seo" in m else f'{value("title")} · {value("tag")} STL | JG3D Works'
    canonical = SITE + path(m, lang)
    product = {
        "@context":"https://schema.org", "@type":"Product", "name":loc(m["title"],lang),
        "url":canonical, "description":loc(m["description"],lang),
        "image":[SITE + photo_path(m,key) for key in gallery],
        "brand":{"@type":"Brand","name":"JG3D Works"},
        "offers":{"@type":"Offer","price":str(m["price"]),"priceCurrency":"USD","availability":"https://schema.org/OnlineOnly","url":item["u"]}
    }
    schema = json.dumps(product,ensure_ascii=False).replace("<", "\\u003c")
    return f"""<!doctype html>
<html lang="{LANG[lang]}" data-site-language="{lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <title>{title}</title>
  <meta name="description" content="{value('description')}">
  <link rel="canonical" href="{SITE}{path(m,lang)}">
  {alts}
  <link rel="alternate" hreflang="x-default" href="{SITE}{path(m,'en')}">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{value('description')}">
  <meta property="og:image" content="{SITE}{photo_path(m,first)}">
  <meta property="og:url" content="{canonical}">
  <script type="application/ld+json">{schema}</script>
  <link rel="icon" href="{prefix}favicon.png">
  <link rel="stylesheet" href="{prefix}styles.css">
  <link rel="stylesheet" href="{prefix}catalog/fichas/detail.css?v=related-1">
  <script defer src="{prefix}script.js"></script>
  <script defer src="{prefix}catalog/fichas/detail.js?v={6 if caption else 5}"></script>
</head>
<body>
  {nav}
  <main class="shell">
    <div class="p-tools">
      <a href="{prefix}catalogo.html">{icon('back')}{t('back')}</a>
      <button id="copy" data-done="{t('done')}">{icon('link')}<span aria-live="polite">{t('copy')}</span></button>
    </div>
    <article class="p-detail">
      <section class="p-gallery{' single' if not many else ''}" aria-label="{t('gallery')}">
        <div class="p-stage">
          <button class="p-open" aria-label="{t('zoom')}">
            <img class="p-current" src="{image(first)}" alt="{tr(m['images'][first])}" width="{width}" height="{height}" fetchpriority="high">
            <span class="p-icon">{icon('zoom')}</span>
          </button>
          {arrows}
          <span class="p-number" aria-live="polite">01 / {len(gallery):02}</span>
        </div>
        <div class="p-thumbs" style="--photos:{len(gallery)}">{''.join(thumbs)}</div>{caption}
      </section>
      <div class="p-info">
        <div class="eyebrow"><i></i>{value('category')}</div>
        <h1>{value('title')}</h1>
        <p class="p-description">{value('description')}</p>
        <dl>{specs}</dl>
        <div class="p-order">
          <div class="p-value"><strong>{price(m)}</strong><span>{icon('file')}{file_label}</span></div>
          <a class="p-buy" href="{escape(item['u'])}" target="_blank" rel="noopener noreferrer">{t('buy')}{icon('out')}</a>
          <small>{icon('download')}{t('digital')}</small>
        </div>
        <div class="p-facts">{facts}</div>
        <a class="p-question" href="{wa}" target="_blank" rel="noopener noreferrer">{icon('chat')}{t('ask')}{icon('out')}</a>
      </div>
    </article>
    <section class="p-related">
      <h2>{t('related')}</h2>
      <div>{related}</div>
    </section>
  </main>
  {footer}
  <dialog class="p-view" aria-label="{t('gallery')}">
    <button class="p-icon close" autofocus aria-label="{t('close')}">{icon('close')}</button>
    <figure>
      <img alt="" class="p-current">
      <figcaption aria-live="polite"></figcaption>
    </figure>
    {arrows}
  </dialog>
</body>
</html>
"""

def build():
    cards = {}
    urls, titles = set(), set()
    assert len(BY_KEY) == len(MODELS)
    for m in MODELS:
        item = BY_SLUG[m["catalog"]]
        assert m["price"] == item["p"], (m["slug"], "Review the Cults price")
        assert m["images"] and all(len(alt)==3 and all(alt) for alt in m["images"].values())
        if m.get('showCaption'):
            for captions in zip(*m['images'].values()):
                assert len(set(captions)) == len(captions), (m["slug"], "Repeated gallery caption")
                assert not any(re.search(r'\b(?:foto|photo)\s+\d+\s*$', c, re.I) for c in captions), (m["slug"], "Placeholder caption")
        assert len(m["images"]) == item["g"] == len(m["source"]["gallerySha256"])
        for image_key, expected in zip(m["images"],m["source"]["gallerySha256"]):
            assert hashlib.sha256((ROOT / img_path(m,image_key)).read_bytes()).hexdigest() == expected
        if "originalSha256" in m["source"]:
            originals = m["source"]["originalSha256"]
            assert len(originals) == len(m["images"])
            for key, expected in zip(m["images"], originals):
                data = (ROOT / photo_path(m, key)).read_bytes()
                assert hashlib.sha256(data).hexdigest() == expected
                assert min(dimensions(m, key)) > 0
        assert (m["files"] or 0) > 0 or (m["files"] is None and m.get("downloadLabel"))
        targets = [key for key, _ in RELATED[m['slug']]]
        assert len(set(targets)) == len(targets) == 4 and m['slug'] not in targets
        for language in FOLDERS:
            url = path(m, language)
            assert url not in urls and re.fullmatch(r"[a-z0-9/-]+[.]html",url)
            urls.add(url)
            h = loc(m.get("seo", m["title"]),language)
            assert h not in titles and h
            titles.add(h)
    assert len({m["catalog"] for m in MODELS}) == len(MODELS)

    for m in MODELS:
        cards[m['catalog']] = {
            'img':img_path(m, next(iter(m['images']))),
            'batch':m.get('batch',0), 'price':m['price'], 'count':len(m['images']), 'tag':m['tag']
        }
        if m.get('keywords'):
            cards[m['catalog']]['keywords'] = m['keywords']
        for lang in FOLDERS:
            file = ROOT / path(m,lang)
            file.parent.mkdir(exist_ok=True,parents=True)
            file.write_text(render(m,lang))
            cards[m['catalog']][lang]={'title':loc(m['short'],lang),'path':path(m,lang)}
    (HERE / 'cards.js').write_text('// Generated by catalog/fichas/build.py\nconst FEATURED = ' + json.dumps(cards,ensure_ascii=False,indent=2) + ';\n')

    # Update only our product entries, retaining the current catalog and all its images.
    sitemap = ROOT / "sitemap.xml"
    content = sitemap.read_text()
    content = re.sub(r'  <!-- JG3D product pages -->.*?  <!-- /JG3D product pages -->\n', '', content, flags=re.S)
    assert content.count('</urlset>') == 1
    entries = ['  <!-- JG3D product pages -->']
    for model in MODELS:
        for language in FOLDERS:
            entries.append('  <url>')
            entries.append(f'    <loc>{SITE}{path(model,language)}</loc>')
            for key in model["images"]:
                entries.append(f'    <image:image><image:loc>{SITE}{photo_path(model,key)}</image:loc></image:image>')
            entries.append('  </url>')
    entries.append('  <!-- /JG3D product pages -->')
    sitemap.write_text(content.replace('</urlset>', '\n'.join(entries) + '\n</urlset>'))

    runpy.run_path(str(HERE.parent / "static_catalog.py"), run_name="__main__")

if __name__ == '__main__':
    build()
