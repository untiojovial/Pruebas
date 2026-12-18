#!/usr/bin/env python3
"""Valida research/sources.json: ids únicos, campos mínimos, estados válidos y coherencia del protocolo."""
import json, sys
from collections import Counter
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ESTADOS = {"verificada", "pendiente", "secundaria", "no-verificada"}

def main() -> int:
    data = json.loads((RAIZ / "research/sources.json").read_text(encoding="utf-8"))
    fuentes = data["sources"]
    errores, avisos = [], []
    for i, c in Counter(f["id"] for f in fuentes).items():
        if c > 1:
            errores.append(f"id duplicado: {i}")
    for f in fuentes:
        fid = f.get("id", "?")
        for campo in ("autor", "obra", "estado_cotejo"):
            if not f.get(campo):
                errores.append(f"{fid}: falta '{campo}'")
        est = f.get("estado_cotejo")
        if est not in ESTADOS:
            errores.append(f"{fid}: estado_cotejo inválido '{est}'")
        if est == "verificada" and not f.get("edicion_consultada"):
            errores.append(f"{fid}: marcada 'verificada' sin edicion_consultada")
        if f.get("pagina") is not None and not f.get("edicion_consultada"):
            errores.append(f"{fid}: página indicada sin edición consultada (prohibido inventar páginas)")
        if est == "secundaria" and not f.get("via_secundaria"):
            avisos.append(f"{fid}: 'secundaria' sin via_secundaria")
    conteo = Counter(f.get("estado_cotejo") for f in fuentes)
    print(f"Fuentes: {len(fuentes)} · " + " · ".join(f"{k}: {v}" for k, v in sorted(conteo.items())))
    for a in avisos:
        print("AVISO", a)
    for e in errores:
        print("ERROR", e)
    return 1 if errores else 0

if __name__ == "__main__":
    sys.exit(main())
