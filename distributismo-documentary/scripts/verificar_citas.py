#!/usr/bin/env python3
"""
Verifica literalmente cada cita que aparece en pantalla contra la copia local de su fuente
(research/fuentes/). Normaliza mayúsculas, puntuación, comillas y espacios; corta en «[…]».
Sale con código 1 si alguna cita de una fuente marcada «verificada» no aparece.
"""
import json, re, sys, html
from pathlib import Path

R = Path(__file__).resolve().parent.parent
F = R / "research/fuentes"
MAPA = {
    "C1": ["C1_outline_of_sanity.txt"], "C2": ["C2_whats_wrong.txt"], "B1": ["B1_servile_state.txt"],
    "B2": ["B2_property.txt"], "B3": ["B3_differential_tax.txt"], "B4": ["B4_restoration.txt"],
    "B5-II": ["GH_greaney.txt"], "L1": ["L1_locke.txt"], "UK-LEYES": ["UK_tulrca1992_s236.txt", "UK_nmw1998_s1.txt"],
    "D-BCE": ["datos/ecb.html"], "D-BDE": ["datos/bde.txt"],
    "QA": ["magisterio/QA.txt"], "MM": ["magisterio/MM.txt"], "GS": ["magisterio/GS.txt"], "CDSI": ["magisterio/CDSI.txt"],
    "CEC": ["magisterio/CEC2.txt"], "CA": ["magisterio/CA.txt"], "DCE": ["magisterio/DCE.txt"], "LE": ["magisterio/LE.txt"],
    "HCH-4": ["magisterio/HCH4.txt"], "HCH-5": ["magisterio/HCH5.txt"],
    "ST-I-II-95": ["tomas/sth2095.txt"], "ST-II-II-120": ["tomas/sth3109.txt"], "ST-I-II-21": ["tomas/sth2006.txt"],
    "ST-II-II-57": ["tomas/sth3057.txt"], "ST-II-II-77": ["tomas/sth3061.txt"], "ST-II-II-78": ["tomas/sth3061.txt"], "ST-II-II-66": ["tomas/sth3061.txt"],
}

def norm(t: str) -> str:
    t = html.unescape(t).lower()
    t = re.sub(r"-\s*\n\s*", "", t)  # palabras partidas por guion de fin de línea
    t = t.replace("j", "i").replace("v", "u")  # grafías latinas (se aplica a todo por simetría)
    t = re.sub(r"[^\w]+", " ", t)
    t = re.sub(r"\b\d{1,3}\b", " ", t)  # números de versículo o de párrafo intercalados
    return re.sub(r"\s+", " ", t).strip()

cache = {}
def fuente(ref: str) -> str:
    claves = [k for k in MAPA if ref == k or ref.startswith(k + "-") or ref.startswith(k)]
    if not claves:
        return ""
    k = max(claves, key=len)
    if k not in cache:
        cache[k] = " ".join(norm((F / f).read_text(encoding="utf-8", errors="replace")) for f in MAPA[k])
    return cache[k]

def fragmentos(texto: str) -> list[str]:
    partes = re.split(r"\[[^\]]*\]|\[…\]|…|«|»|·|\s—\s", texto)
    return [p for p in (norm(x) for x in partes) if len(p.split()) >= 4]

def main() -> int:
    src = {s["id"]: s for s in json.loads((R / "research/sources.json").read_text())["sources"]}
    sb = json.loads((R / "script/storyboard.json").read_text())["segmentos"]
    fallos = ok = 0
    for seg in sb:
        v = seg["visual"]
        ref = v.get("ref")
        if not ref:
            continue
        texto = v.get("original") or v.get("latin") or (v.get("texto") if v.get("k") == "documento" else None)
        if not texto:
            continue
        estado = src.get(ref, {}).get("estado_cotejo", "?")
        t = fuente(ref)
        if not t:
            print(f"SIN COPIA LOCAL  {seg['id']:8s} {ref} ({estado})"); continue
        malos = [f for f in fragmentos(texto) if f not in t]
        if malos:
            fallos += estado == "verificada"
            print(f"✗ {seg['id']:8s} {ref:16s} ({estado}) no aparece: «{malos[0][:90]}»")
        else:
            ok += 1
            print(f"✓ {seg['id']:8s} {ref:16s} ({estado})")
    print(f"\nCitas en pantalla verificadas literalmente: {ok} · fallos en fuentes verificadas: {fallos}")
    return 1 if fallos else 0

if __name__ == "__main__":
    sys.exit(main())
