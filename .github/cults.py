"""Read a single published JG3D design. No API response bodies in logs."""
import base64
import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

NICK = "JoacoGelos"


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def slug(url):
    parsed = urllib.parse.urlsplit(url)
    value = parsed.path.rstrip("/").split("/")[-1]
    if (parsed.scheme != "https" or parsed.netloc != "cults3d.com"
            or not re.fullmatch(r"[a-zA-Z0-9_-]{1,300}", value)):
        raise SystemExit("Usá el enlace completo de la ficha en cults3d.com.")
    return value


def query(fields):
    key = os.environ.get("CULTS_API_KEY", "").strip()
    if not key:
        raise SystemExit("Falta configurar el secreto CULTS_API_KEY en GitHub Actions.")
    auth = base64.b64encode(f"{NICK}:{key}".encode()).decode()
    request = urllib.request.Request("https://cults3d.com/graphql",
        data=urllib.parse.urlencode({"query": "{" + fields + "}"}).encode(),
        headers={"Authorization": "Basic " + auth, "Accept": "application/json",
                 "User-Agent": "JG3Dworks-Catalog/1.0"})
    try:
        with urllib.request.build_opener(NoRedirect()).open(request, timeout=25) as r:
            result = json.load(r)
    except urllib.error.HTTPError as e:
        raise SystemExit(f"Cults HTTP {e.code}. Revisá permisos y límites de la API.") from None
    except (OSError, ValueError):
        raise SystemExit("Cults no devolvió una respuesta JSON válida.") from None
    return result.get("data") or {}


def fetch(url):
    identifier = slug(url)
    def design(fields):
        return query('creation(slug: "' + identifier + '") {' + fields + '}').get("creation") or {}

    record = design("name(locale: EN) shortUrl creator {nick} publishedAt "
                    "illustrationImageUrl price(currency: USD) {cents} tags(locale: EN)")
    if not record:
        raise SystemExit("No se pudo leer el diseño. Revisá el enlace y el acceso a Cults.")
    if (record["creator"]["nick"].lower() != NICK.lower() or not record.get("publishedAt")):
        raise SystemExit("Solo se admiten diseños publicados de JoacoGelos.")
    record["source"] = url
    schema = query('__type(name:"Creation"){fields{name args{name}}}').get("__type") or {}
    fields = {f["name"]: {arg["name"] for arg in f["args"]} for f in schema.get("fields", [])}
    def read(field):
        if fields and field not in fields:
            return
        value = design(field).get(field)
        if value:
            record[field] = value
        elif not fields or "locale" in fields[field]:
            for lang in ("PT", "EN"):
                value = design(f"{field}(locale:{lang})").get(field)
                if value:
                    record[field] = value
                    break

    read("description")
    if not record.get("description"):
        raise SystemExit("No se recibió la descripción de Cults. No se generó la ficha.")
    for field in ("printingSettings", "printSettings", "printingInstructions",
                  "manufacturingSettings", "settings", "instructions"):
        read(field)
        if record.get(field):
            break
    if "illustrations" in fields or not fields:
        images = design("illustrations {imageUrl position}").get("illustrations")
        if images:
            record["illustrations"] = images
    return record


if __name__ == "__main__":
    url = os.environ.get("DESIGN_URL") or Path(".github/cults-request.txt").read_text().strip()
    data = fetch(url)
    Path("cults-ficha.json").write_text(json.dumps(data, ensure_ascii=False, indent=2))
    print("Ficha recuperada. Campos disponibles:", ", ".join(data))
