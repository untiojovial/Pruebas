#!/usr/bin/env python3
"""
Valida research/claims.json contra sources.json y el storyboard exportado.

  python3 scripts/validate_claims.py           # modo borrador: errores de integridad + informe
  python3 scripts/validate_claims.py --final   # además FALLA si el montaje muestra citas no cotejadas
"""
import json, sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
TIPOS = {"hecho_documentado", "cita_textual", "interpretacion_academica", "analogia_conceptual", "argumento_filosofico_propio", "hipotesis_discutida"}

def cargar(p):
    return json.loads((RAIZ / p).read_text(encoding="utf-8"))

def main() -> int:
    final = "--final" in sys.argv
    fuentes = {f["id"]: f for f in cargar("research/sources.json")["sources"]}
    claims = {c["id"]: c for c in cargar("research/claims.json")["claims"]}
    sb = cargar("script/storyboard.json")
    errores, bloqueos = [], []
    for c in claims.values():
        if c["tipo"] not in TIPOS:
            errores.append(f"{c['id']}: tipo inválido {c['tipo']}")
        for s in c["fuentes"]:
            if s not in fuentes:
                errores.append(f"{c['id']}: fuente inexistente {s}")
        if c["tipo"] == "cita_textual" and not c["fuentes"]:
            errores.append(f"{c['id']}: cita sin fuente")
        if c["tipo"] in ("hecho_documentado", "interpretacion_academica", "cita_textual") and not c["fuentes"] and c["id"] not in ("C-GEN-07", "C-REC-03"):
            errores.append(f"{c['id']}: {c['tipo']} sin fuentes")
    usados = set()
    for seg in sb["segmentos"]:
        for cid in seg.get("claims", []):
            usados.add(cid)
            if cid not in claims:
                errores.append(f"{seg['id']}: claim inexistente {cid}")
        v = seg["visual"]
        ref = v.get("ref")
        if ref:
            if ref not in fuentes:
                errores.append(f"{seg['id']}: visual con ref inexistente {ref}")
            elif fuentes[ref]["estado_cotejo"] == "secundaria" and "apud" in v.get("fuente", ""):
                pass  # cita declarada en pantalla como tomada de fuente secundaria (apud …): admisible
            elif fuentes[ref]["estado_cotejo"] != "verificada":
                bloqueos.append(f"{seg['id']}: muestra '{ref}' en estado '{fuentes[ref]['estado_cotejo']}'")
            if ref in fuentes and fuentes[ref]["estado_cotejo"] == "no-verificada":
                errores.append(f"{seg['id']}: muestra en pantalla una fuente NO verificada ({ref})")
    sin_uso = sorted(set(claims) - usados - {"C-GEN-07", "C-GEN-05", "C-TRA-04", "C-HIS-01"})
    print(f"Claims: {len(claims)} · usados en el montaje: {len(usados)} · segmentos: {len(sb['segmentos'])}")
    por_tipo = {}
    for c in claims.values():
        por_tipo[c["tipo"]] = por_tipo.get(c["tipo"], 0) + 1
    print("Por tipo: " + " · ".join(f"{k}: {v}" for k, v in sorted(por_tipo.items())))
    if sin_uso:
        print("AVISO claims sin uso en el montaje:", ", ".join(sin_uso))
    print(f"Citas en pantalla pendientes de cotejo: {len(bloqueos)}")
    for e in errores:
        print("ERROR", e)
    if final and bloqueos:
        for b in bloqueos:
            print("BLOQUEA MONTAJE FINAL", b)
        return 2
    return 1 if errores else 0

if __name__ == "__main__":
    sys.exit(main())
