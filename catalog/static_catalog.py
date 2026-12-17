"""Regenera el contenido inicial de catalogo.html desde los datos del catálogo."""
import json
import re
from hashlib import sha256
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
START = '<!-- inicio de tarjetas generadas -->'
END = '<!-- fin de tarjetas generadas -->'


def card(item, details):
    # El HTML inicial usa el idioma de los textos de respaldo del catálogo.
    # El navegador reemplaza la grilla con la selección e idioma del visitante.
    page = details.get('es')
    url = escape(page['path'] if page else item['u'])
    title = escape(page['title'] if page else item['n'])
    image = escape(details.get('img') or item['img'])
    price = f"US$ {item['p']:g}" if item['p'] else 'GRATIS'
    action = 'Ver ficha' if page else 'Ver en Cults3D'
    tag = escape(details.get('tag') or item.get('v') or '')
    return (
        '<article class="cat-card" lang="es">'
        f'<a class="cat-img" href="{url}"><img loading="lazy" src="{image}" alt="{title}"></a>'
        f'<div class="cat-body"><h3><a href="{url}">{title}</a></h3>'
        f'<div class="cat-meta">{tag}</div><div class="cat-foot">'
        f'<span class="cat-price"><i></i>{price}</span>'
        f'<a class="cat-cta" href="{url}">{action}</a></div></div></article>'
    )


def generate(root=ROOT):
    target = root / 'catalogo.html'
    html = target.read_text(encoding='utf-8')

    def read_data(path, name):
        nonlocal html
        raw = (root / path).read_bytes()
        data = json.loads(raw.decode('utf-8').split(f'const {name} = ', 1)[1].strip().rstrip(';'))
        version = sha256(raw).hexdigest()[:12]
        html = re.sub(re.escape(path) + r'\?v=[^"]+', f'{path}?v={version}', html)
        return data

    items = read_data('catalog/data.js', 'CATALOG')
    cards = read_data('catalog/fichas/cards.js', 'FEATURED')
    if not items or len({item['s'] for item in items}) != len(items):
        raise ValueError('Catálogo vacío o con identificadores repetidos')
    html, count = re.subn(r'(<h2 id="cat-title"[^>]*>)\d+ diseños\.',
                          lambda m: f'{m[1]}{len(items)} diseños.', html)
    if count != 1 or html.count(START) != 1 or html.count(END) != 1:
        raise ValueError('Revisar los marcadores de catalogo.html')
    rows = [card(item, cards.get(item['s'], {}))
            for item in sorted(items, key=lambda x: x['d'], reverse=True)]
    start = html.index(START) + len(START)
    end = html.index(END, start)
    html = html[:start] + '\n        ' + '\n        '.join(rows) + '\n      ' + html[end:]
    target.write_text(html, encoding='utf-8')


if __name__ == '__main__':
    generate()
