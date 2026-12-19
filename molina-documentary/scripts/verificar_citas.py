#!/usr/bin/env python3
"""
Verifica cada cita en pantalla contra la copia local de su fuente (research/fuentes/).
- Fuentes digitales: coincidencia exacta tras normalizar.
- Fuentes OCR (BAE 1854, escaneos de archive.org): coincidencia aproximada por fragmento
  (rapidfuzz, umbral 88/100), que tolera errores de reconocimiento pero no palabras cambiadas.
Sale con 1 si algún fragmento de una fuente «verificada» no se encuentra.
"""
import json, re, sys, html
from pathlib import Path
from rapidfuzz import fuzz

R = Path(__file__).resolve().parent.parent
F = R / "research/fuentes"
MAPA = {"MOL2": "molina_t2.txt", "MOL1": "molina_t1.txt", "SOTW": "concordia1876.txt", "HEVIA": "concordia_estudio.txt",
        "SCHUMP": "schumpeter_hea.txt",
        "MISES": "A_theoryofmoneyandcredit.txt", "HAYEK-DM": "A_denationalisationofmoneytheargumentrefined_201908.txt",
        "HAYEK-UKS": "A_the-use-of-knowledge-in-society-f.-a.-hayek.-1945.txt", "HDS": "A_MoneyBankCreditAndEconomicCycles.txt",
        "ROTH": "A_an-austrian-perspective-on-the-history-of-economic-thought.txt"}
UMBRAL = 88

def norm_lat(t: str) -> str:
    """Latín de imprenta antigua leído por OCR: s larga leída como f, u/v, i/j, ae/æ leída como x.
    Se aplica igual a la cita y a la fuente, y se suprimen los espacios (el OCR los pega o los parte)."""
    t = html.unescape(t).lower()
    t = re.sub(r"-\s+", "", t)
    t = t.replace("æ", "ae").replace("œ", "oe").replace("ſ", "s")
    t = t.translate(str.maketrans("áéíóúàèìòùâêîôûäëïöüfvj", "aeiouaeiouaeiouaeiousui"))
    t = t.replace("ae", "x")
    return re.sub(r"[^a-z0-9]+", "", t)

def norm(t: str) -> str:
    t = html.unescape(t).lower()
    t = re.sub(r"digitized by goo\w*", " ", t)
    t = re.sub(r"-\s+", "", t)               # palabras partidas a final de línea
    t = re.sub(r"[^\w]+", " ", t)
    t = t.translate(str.maketrans("áéíóúàèìòùâêîôûäëïöü", "aeiouaeiouaeiouaeiou"))
    return re.sub(r"\s+", " ", t).strip()

cache = {}
LATIN = ("MOL1", "MOL2", "SOTW")
def es_latin(ref): return ref.startswith(LATIN)
def texto(ref):
    k = next((k for k in sorted(MAPA, key=len, reverse=True) if ref.startswith(k)), None)
    if k is None: return None
    if k not in cache:
        crudo = (F / MAPA[k]).read_text(encoding="utf-8", errors="replace")
        cache[k] = norm_lat(crudo) if k in LATIN else norm(crudo)
    return cache[k]

def fragmentos(t, lat=False):
    trozos = [x for x in re.split(r"\[[^\]]*\]|\[…\]|…", t) if len(norm(x).split()) >= 4]
    return [norm_lat(x) if lat else norm(x) for x in trozos]

def main():
    src = {s["id"]: s for s in json.loads((R / "research/sources.json").read_text())["sources"]}
    sb = json.loads((R / "script/storyboard.json").read_text())["segmentos"]
    fallos = ok = 0
    for seg in sb:
        v = seg["visual"]; ref = v.get("ref")
        if not ref or not v.get("original"): continue
        t = texto(ref); s = src.get(ref, {})
        if t is None: print(f"SIN COPIA  {seg['id']} {ref}"); continue
        peores = []
        lat = es_latin(ref)
        frs = [(norm_lat(x) if lat else norm(x)) for x in v["cotejo"]] if v.get("cotejo") else fragmentos(v["original"], lat)
        for f in frs:
            if f in t: sc = 100.0
            elif s.get("ocr"):
                sc = fuzz.partial_ratio(f, t, score_cutoff=0) if len(f) < 600 else 0
            else: sc = 0.0
            peores.append((sc, f))
        sc, f = min(peores)
        if sc >= (UMBRAL if s.get("ocr") else 100):
            ok += 1; print(f"✓ {seg['id']:8s} {ref:10s} {'OCR ' if s.get('ocr') else ''}{sc:5.1f}")
        else:
            fallos += s.get("estado_cotejo") == "verificada"
            print(f"✗ {seg['id']:8s} {ref:10s} {sc:5.1f} «{f[:90]}»")
    print(f"\nCitas verificadas: {ok} · fallos: {fallos}")
    return 1 if fallos else 0

if __name__ == "__main__":
    sys.exit(main())
