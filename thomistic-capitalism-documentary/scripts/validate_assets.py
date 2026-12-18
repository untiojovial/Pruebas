#!/usr/bin/env python3
"""Valida assets/licenses/assets.json: cada recurso visual o sonoro tiene licencia, origen y naturaleza (archivo/recreación)."""
import json, sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
NATURALEZAS = {"documento_historico", "obra_de_arte_historica", "fotografia", "recreacion", "generado_por_codigo", "composicion_original"}

def main() -> int:
    m = json.loads((RAIZ / "assets/licenses/assets.json").read_text(encoding="utf-8"))
    errores, avisos = [], []
    listados = set()
    for a in m["assets"]:
        aid = a.get("id", "?")
        for campo in ("naturaleza", "licencia", "origen", "estado"):
            if not a.get(campo):
                errores.append(f"{aid}: falta {campo}")
        if a.get("naturaleza") not in NATURALEZAS:
            errores.append(f"{aid}: naturaleza inválida")
        if a.get("naturaleza") in ("recreacion", "generado_por_codigo") and not a.get("rotulo_en_pantalla"):
            errores.append(f"{aid}: una recreación debe declararse en pantalla (rotulo_en_pantalla)")
        p = a.get("ruta")
        if p:
            listados.add(p)
            if a.get("estado") == "disponible" and not (RAIZ / p).exists():
                errores.append(f"{aid}: marcado disponible pero no existe {p}")
        if a.get("estado") == "pendiente":
            avisos.append(f"{aid}: pendiente de obtener ({a.get('descripcion', '')})")
    for carpeta in ("assets/images", "assets/manuscripts", "assets/portraits", "assets/maps", "assets/music", "audio/music"):
        for f in (RAIZ / carpeta).glob("*"):
            if f.is_file() and f.name != ".gitkeep" and str(f.relative_to(RAIZ)) not in listados:
                errores.append(f"archivo sin registrar en el manifiesto: {f.relative_to(RAIZ)}")
    print(f"Recursos registrados: {len(m['assets'])} · pendientes: {len(avisos)}")
    for e in errores:
        print("ERROR", e)
    return 1 if errores else 0

if __name__ == "__main__":
    sys.exit(main())
