#!/usr/bin/env python3
"""
Coteja los textos latinos de la Summa en research/sources.json con el Corpus Thomisticum
(texto de la edición Leonina). Cada fragmento entre '[...]' debe aparecer literalmente
(normalizando mayúsculas, puntuación y espacios). Si todos aparecen, la fuente pasa a 'verificada'
y se registran la edición consultada, la URL y la fecha. Si no, se informa del primer desajuste.
"""
import html, json, re, sys, urllib.request, datetime
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PAGINAS = {  # (parte, cuestión) -> página del Corpus Thomisticum
    ("II-II", range(57, 61)): "sth3057.html",
    ("II-II", range(61, 79)): "sth3061.html",
    ("I-II", range(95, 98)): "sth2095.html",
}
BASE = "https://www.corpusthomisticum.org/"

def norm(t: str) -> str:
    t = t.lower().replace("j", "i").replace("v", "u")  # grafías latinas
    t = re.sub(r"[^a-z ]", " ", t)
    return re.sub(r"\s+", " ", t).strip()

def pagina(parte, q):
    for (p, rango), url in PAGINAS.items():
        if p == parte and q in rango:
            return url
    return None

cache = {}
def texto(url):
    if url not in cache:
        raw = urllib.request.urlopen(BASE + url, timeout=60).read().decode("utf-8", "replace")
        cache[url] = norm(html.unescape(re.sub(r"<[^>]+>", " ", raw)))
    return cache[url]

def main():
    p = RAIZ / "research/sources.json"
    data = json.loads(p.read_text(encoding="utf-8"))
    hoy = datetime.date.today().isoformat()
    for s in data["sources"]:
        if s.get("obra") != "Summa Theologiae" or not s.get("texto_literal"):
            continue
        url = pagina(s.get("parte"), s.get("cuestion"))
        if not url:
            print("SIN PÁGINA", s["id"]); continue
        t = texto(url)
        frags = [norm(f) for f in re.split(r"\[[^\]]*\]", s["texto_literal"]) if norm(f)]
        fallos = [f for f in frags if f not in t]
        if fallos:
            # localizar el primer punto de divergencia para informar
            f = fallos[0]; pal = f.split(); k = len(pal)
            while k > 3 and " ".join(pal[:k]) not in t: k -= 1
            print(f"DESAJUSTE {s['id']}: coincide hasta «{' '.join(pal[:k])}» · sigue «{' '.join(pal[k:k+8])}»")
            s["estado_cotejo"] = "pendiente"
            continue
        s["estado_cotejo"] = "verificada"
        s["edicion_consultada"] = f"Corpus Thomisticum, texto de la ed. Leonina ({BASE}{url}), consultado {hoy}"
        s["url_doi"] = BASE + url
        s["nivel_certeza"] = "alto; texto latino cotejado fragmento a fragmento"
        print("✓", s["id"], f"({len(frags)} fragmentos)")
    p.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

if __name__ == "__main__":
    sys.exit(main())
