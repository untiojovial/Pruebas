#!/usr/bin/env python3
"""Informe del consejo de 13 inversores: datos.json → HTML → PDF.

Solo usa la biblioteca estándar de Python. Para el PDF busca Chrome, Edge, Brave o Chromium y les pide que
impriman el HTML. Si no encuentra ninguno, deja el HTML: se abre en el navegador y Imprimir → Guardar como PDF.

Uso:
  python3 informe.py datos.json                       # crea informe-inversores.html y .pdf al lado
  python3 informe.py datos.json informe.pdf
El formato de datos.json está en referencias/formato-datos.md. Una empresa: 7 páginas. Dos: una página de
comparación delante y 6 páginas por empresa.
"""
import html
import json
import os
import platform
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

VERDE, AMBAR, ROJO, AZUL = "#1f9e7a", "#e3a008", "#d1495b", "#2f5d8a"
TINTA, SUAVE, LINEA, FONDO, ORO = "#15202b", "#5d6b78", "#dfe4e8", "#f4f6f8", "#b8862b"


def e(x):
    return html.escape("" if x is None else str(x))


def corta(x, n):
    x = "" if x is None else str(x)
    return x if len(x) <= n else x[: n - 1].rstrip() + "…"


def numero(n):
    try:
        return float(n)
    except (TypeError, ValueError):
        return None


def num(n, dec=2, suf=""):
    v = numero(n)
    if v is None:
        return "—" if n in (None, "") else e(n)
    s = f"{v:,.{dec}f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return s + suf


def dinero(n, moneda="EUR", dec=2):
    simb = {"EUR": " €", "USD": " $", "GBP": " £", "GBp": " p", "CHF": " CHF"}.get(moneda or "EUR", " " + (moneda or ""))
    v = num(n, dec)
    return v if v == "—" else v + simb


def color_voto(v):
    v = (v or "").upper()
    return VERDE if "FAVOR" in v else ROJO if "CONTRA" in v else AMBAR if "ESPERA" in v else SUAVE


def color_veredicto(v):
    v = (v or "").upper()
    return VERDE if "INTERESANTE" in v else ROJO if "NO PASA" in v else AZUL if "DIVIDE" in v else AMBAR if "EXIGENTE" in v else SUAVE


def chip(txt, col, grande=False):
    tam = "font-size:11px;padding:2px 9px" if grande else ""
    return f'<span class="chip" style="background:{col};{tam}">{e(txt)}</span>'


def iniciales(nombre):
    partes = [p for p in (nombre or "?").replace("García ", "").split() if p[:1].isupper()]
    return "".join(p[0] for p in partes[:2]) or "?"


def avatar(v, tam=30):
    c = color_voto(v.get("voto"))
    return (f'<span class="av" style="width:{tam}px;height:{tam}px;font-size:{tam * 0.38:.0f}px;border-color:{c};color:{c}">'
            f'{e(iniciales(v.get("inversor")))}</span>')


def marcador(emp):
    m = emp.get("marcador") or {}
    votos = emp.get("votos", [])
    af = m.get("a_favor", sum(1 for v in votos if "FAVOR" in (v.get("voto") or "").upper()))
    es = m.get("a_la_espera", sum(1 for v in votos if "ESPERA" in (v.get("voto") or "").upper()))
    co = m.get("en_contra", sum(1 for v in votos if "CONTRA" in (v.get("voto") or "").upper()))
    return af, es, co, m.get("nota")


def barra_marcador(af, es, co, ancho=600, alto=26):
    tot = max(af + es + co, 1)
    x, partes = 0, ""
    for n, col in ((af, VERDE), (es, AMBAR), (co, ROJO)):
        w = ancho * n / tot
        if n:
            partes += (f'<rect x="{x:.1f}" y="0" width="{w:.1f}" height="{alto}" fill="{col}"/>'
                       f'<text x="{x + w / 2:.1f}" y="{alto / 2 + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">{n}</text>')
        x += w
    return f'<svg viewBox="0 0 {ancho} {alto}" width="100%" style="border-radius:8px;overflow:hidden;display:block">{partes}</svg>'


def grafico_valor(emp, ancho=640):
    """Precio de hoy frente a los tres valores del análisis (prudente, base, optimista)."""
    val = emp.get("valor") or {}
    precio = numero(emp.get("precio"))
    pts = [(k, numero(val.get(k))) for k in ("prudente", "base", "optimista") if numero(val.get(k))]
    if not precio or not pts:
        return f'<p style="color:{SUAVE}">Sin valor con flujos descontados para esta empresa: {e(val.get("supuestos") or "ver los múltiplos de arriba.")}</p>'
    tope = max([precio] + [v for _, v in pts]) * 1.12
    mon = emp.get("moneda")
    alto, filas = 34, ""
    filas_datos = [("Precio de hoy", precio, TINTA)] + [(f"Valor {k}", v, VERDE if v >= precio else ROJO) for k, v in pts]
    for i, (et, v, col) in enumerate(filas_datos):
        y = i * alto
        w = (ancho - 260) * v / tope
        filas += (f'<text x="0" y="{y + 20}" font-size="12.5" font-weight="700" fill="{TINTA}">{e(et)}</text>'
                  f'<rect x="130" y="{y + 6}" width="{w:.1f}" height="20" rx="5" fill="{col}" opacity="{1 if i == 0 else .85}"/>'
                  f'<text x="{136 + w:.1f}" y="{y + 21}" font-size="12.5" font-weight="800" fill="{col}">{dinero(v, mon)}</text>')
    xp = 130 + (ancho - 260) * precio / tope
    filas += f'<line x1="{xp:.1f}" y1="0" x2="{xp:.1f}" y2="{alto * len(filas_datos)}" stroke="{TINTA}" stroke-dasharray="3 3" stroke-width="1"/>'
    return f'<svg viewBox="0 0 {ancho} {alto * len(filas_datos)}" width="100%">{filas}</svg>'


CSS = f"""
@page {{ size: A4; margin: 0; }}
* {{ box-sizing: border-box; }}
html, body {{ margin: 0; padding: 0; }}
body {{ font-family: -apple-system, "Helvetica Neue", "Segoe UI", Roboto, Arial, sans-serif; color: {TINTA};
       -webkit-print-color-adjust: exact; print-color-adjust: exact; background: #fff; }}
.pag {{ width: 210mm; height: 297mm; padding: 15mm 16mm 13mm; position: relative; overflow: hidden; page-break-after: always; }}
.pag:last-child {{ page-break-after: auto; }}
.cab {{ display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid {TINTA};
        padding-bottom: 6px; margin-bottom: 14px; font-size: 11px; color: {SUAVE}; letter-spacing: .04em; text-transform: uppercase; }}
.cab b {{ color: {TINTA}; }}
.pie {{ position: absolute; bottom: 8mm; left: 16mm; right: 16mm; font-size: 8.5px; color: {SUAVE};
        border-top: 1px solid {LINEA}; padding-top: 5px; display: flex; justify-content: space-between; gap: 24px; }}
h1 {{ font-size: 30px; margin: 0 0 6px; line-height: 1.1; }}
h2 {{ font-size: 20px; margin: 0 0 10px; }}
h3 {{ font-size: 12px; margin: 12px 0 6px; text-transform: uppercase; letter-spacing: .05em; color: {SUAVE}; }}
p, li {{ font-size: 11.5px; line-height: 1.45; }}
.portada {{ background: linear-gradient(160deg, #0f1b26 0%, #1d3346 55%, #3a3220 100%); color: #fff; }}
.portada .cab {{ border-color: rgba(255,255,255,.5); color: rgba(255,255,255,.75); }}
.portada .cab b {{ color: #fff; }}
.portada .pie {{ color: rgba(255,255,255,.7); border-color: rgba(255,255,255,.25); }}
.tarjeta {{ background: #fff; color: {TINTA}; border-radius: 16px; padding: 18px 22px; }}
.gris {{ background: {FONDO}; border-radius: 12px; padding: 10px 14px; }}
.chip {{ display: inline-block; padding: 1px 7px; border-radius: 999px; font-weight: 700; font-size: 9.5px; color: #fff; white-space: nowrap; }}
.fila {{ display: flex; gap: 12px; }}
.fila > * {{ flex: 1; }}
.dato {{ background: {FONDO}; border-radius: 10px; padding: 9px 12px; color: {TINTA}; }}
.dato small {{ display: block; font-size: 10px; color: {SUAVE}; text-transform: uppercase; letter-spacing: .04em; }}
.dato b {{ font-size: 17px; }}
table {{ width: 100%; border-collapse: collapse; font-size: 10.3px; }}
th {{ background: {TINTA}; color: #fff; text-align: left; padding: 5px 6px; font-weight: 600; }}
td {{ padding: 4px 6px; border-bottom: 1px solid {LINEA}; vertical-align: top; }}
tr:nth-child(even) td {{ background: {FONDO}; }}
td.n, th.n {{ text-align: right; white-space: nowrap; }}
.aviso {{ font-size: 10px; color: {SUAVE}; border-left: 3px solid {ORO}; padding: 6px 10px; background: #fbf7ee; border-radius: 0 8px 8px 0; }}
.av {{ display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; border: 2.5px solid; font-weight: 800;
       background: #fff; flex: none; }}
.rejilla {{ display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }}
.ficha {{ border: 1px solid {LINEA}; border-radius: 12px; padding: 8px 11px; break-inside: avoid; }}
.ficha .top {{ display: flex; align-items: center; gap: 9px; }}
.ficha .nom {{ font-weight: 800; font-size: 12.5px; }}
.ficha .est {{ font-size: 9.5px; color: {SUAVE}; text-transform: uppercase; letter-spacing: .04em; }}
.ficha p {{ margin: 4px 0 2px; font-size: 10.4px; line-height: 1.35; }}
.ficha ul {{ margin: 2px 0; padding-left: 16px; }}
.ficha li {{ font-size: 9.3px; line-height: 1.3; }}
.ficha .cam {{ font-size: 9px; line-height: 1.3; color: {SUAVE}; }}
.conf {{ display: inline-block; width: 60px; height: 7px; background: {LINEA}; border-radius: 4px; vertical-align: middle; overflow: hidden; }}
.conf i {{ display: block; height: 100%; }}
ul, ol {{ margin: 4px 0 0; padding-left: 18px; }}
a {{ color: {AZUL}; text-decoration: none; }}
"""


def conf(v):
    c = numero(v.get("confianza")) or 0
    return f'<span class="conf"><i style="width:{max(0, min(100, c)):.0f}%;background:{color_voto(v.get("voto"))}"></i></span> <span style="font-size:9.5px;color:{SUAVE}">{c:.0f}</span>'


def cabecera(d, emp, pagina, total):
    nombre = emp.get("nombre") if emp else "Comparación"
    return (f'<div class="cab"><span><b>El consejo de los 13</b> · {e(nombre)}{(" · " + e(emp.get("ticker"))) if emp else ""}</span>'
            f'<span>{e(d.get("fecha"))} · {pagina}/{total}</span></div>')


def pie():
    return ('<div class="pie"><span>Análisis educativo hecho con IA a partir de datos públicos y de los métodos que cada inversor ha publicado. '
            'No son ellos ni hablan por ellos. No es asesoramiento financiero ni una recomendación de compra o venta.</span><span>Hecho con Claude</span></div>')


def bloque_claves(emp):
    g = emp.get("gestor") or {}
    bien, mal = (g.get("a_favor") or [])[:2], (g.get("en_contra") or [])[:2]
    if not bien and not mal:
        return ""
    li = lambda xs: "".join(f"<li>{e(corta(x, 120))}</li>" for x in xs)
    return (f'<div class="fila" style="margin-top:8mm"><div><div style="font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#7fd8b9">Lo mejor</div>'
            f'<ul style="margin-top:3px">{li(bien)}</ul></div><div><div style="font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#f3a0aa">Lo peor</div>'
            f'<ul style="margin-top:3px">{li(mal)}</ul></div></div>')


def pagina_portada(d, emp, p, t):
    af, es, co, nota = marcador(emp)
    ver = emp.get("veredicto") or "—"
    av = "".join(f'<div style="text-align:center;width:44px">{avatar(v, 36)}<div style="font-size:8px;opacity:.8;margin-top:2px">{e(corta((v.get("inversor") or "").split()[-1], 10))}</div></div>'
                 for v in emp.get("votos", [])[:13])
    cot = emp.get("cotizacion") or {}
    return f"""<section class="pag portada">{cabecera(d, emp, p, t)}
<div style="margin-top:14mm">
  <div style="font-size:13px;letter-spacing:.12em;text-transform:uppercase;opacity:.8">13 inversores legendarios · 13 métodos</div>
  <h1 style="font-size:36px;margin-top:8px">{e(emp.get("nombre"))}</h1>
  <div style="font-size:15px;opacity:.85">{e(emp.get("ticker"))} · {e(emp.get("bolsa"))} · {e(emp.get("sector"))} · {dinero(emp.get("precio"), emp.get("moneda"))} el {e(emp.get("fecha_precio"))}</div>
  <div style="font-size:12.5px;opacity:.75;margin-top:4px">{e(emp.get("que_hace"))}</div>
</div>
<div class="tarjeta" style="margin-top:11mm">
  <div style="font-size:12px;color:{SUAVE};text-transform:uppercase;letter-spacing:.06em">El veredicto del consejo · convicción {e(emp.get("conviccion") or "—")}</div>
  <div style="font-size:38px;font-weight:900;color:{color_veredicto(ver)};line-height:1.08;margin:6px 0 10px">{e(ver)}</div>
  {barra_marcador(af, es, co)}
  <div class="fila" style="margin-top:8px;font-size:11px">
    <div><b style="color:{VERDE}">{af} a favor</b></div><div><b style="color:{AMBAR}">{es} a la espera</b></div>
    <div><b style="color:{ROJO}">{co} en contra</b></div><div style="text-align:right">Nota del consejo: <b>{num(nota, 0)}/100</b></div>
  </div>
  <p style="font-size:15px;line-height:1.45;margin:12px 0 0"><b>{e(emp.get("frase", ""))}</b></p>
</div>
<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;margin-top:9mm">{av}</div>
{bloque_claves(emp)}
<div class="fila" style="margin-top:7mm">
  <div class="dato"><small>En un año</small><b>{num(cot.get("rentabilidad_1a_pct"), 1, " %")}</b></div>
  <div class="dato"><small>5 años, al año</small><b>{num(cot.get("rentabilidad_5a_anual_pct"), 1, " %")}</b></div>
  <div class="dato"><small>Peor caída (5 años)</small><b>{num(cot.get("peor_caida_5a_pct"), 1, " %")}</b></div>
  <div class="dato"><small>52 semanas</small><b style="font-size:14px">{num(cot.get("min_52"))}-{num(cot.get("max_52"))}</b></div>
</div>
{pie()}</section>"""


def pagina_consejo(d, emp, p, t):
    filas = "".join(
        f"<tr><td style='width:31%'><div style='display:flex;gap:7px;align-items:center'>{avatar(v, 26)}<div><b>{e(v.get('inversor'))}</b><br>"
        f"<span style='color:{SUAVE};font-size:9px'>{e(v.get('estilo'))}</span></div></div></td>"
        f"<td style='width:15%'>{chip(v.get('voto') or 'SIN VOTO', color_voto(v.get('voto')))}<br>{conf(v)}</td>"
        f"<td>{e(corta(sin_prefijo(v.get('frase')), 170))}</td></tr>" for v in emp.get("votos", []))
    af, es, co, nota = marcador(emp)
    return f"""<section class="pag">{cabecera(d, emp, p, t)}
<h2>Los 13 votos</h2>
<div class="fila" style="margin-bottom:9px"><div class="dato"><small>A favor</small><b style="color:{VERDE}">{af}</b></div>
<div class="dato"><small>A la espera</small><b style="color:{AMBAR}">{es}</b></div><div class="dato"><small>En contra</small><b style="color:{ROJO}">{co}</b></div>
<div class="dato"><small>Nota del consejo</small><b>{num(nota, 0)}/100</b></div></div>
<table><tr><th>Inversor (su método)</th><th>Voto · confianza</th><th>Lo que ve, a su manera</th></tr>{filas}</table>
<p style="font-size:9.5px;color:{SUAVE};margin-top:6px">A favor = con su método, entraría a este precio · A la espera = le gusta algo, pero no a este precio o le falta información · En contra = no entraría.
La nota pondera cada voto por su confianza (a favor 100, a la espera 50, en contra 0).</p>
{pie()}</section>"""


def pagina_numeros(d, emp, p, t):
    def marca(c):
        return f'<b style="color:{VERDE}">✓</b>' if c is True else f'<b style="color:{ROJO}">✗</b>' if c is False else "—"
    filas = "".join(f"<tr><td><b>{e(m.get('que'))}</b><br><span style='color:{SUAVE};font-size:9px'>{e(m.get('explicacion'))}</span></td>"
                    f"<td class='n'><b>{e(m.get('valor'))}</b></td><td>{e(m.get('pide'))}</td><td>{e(m.get('quien'))}</td><td class='n'>{marca(m.get('cumple'))}</td></tr>"
                    for m in emp.get("metricas_clave", [])[:13])
    val = emp.get("valor") or {}
    margen = numero(val.get("margen_pct"))
    txt_margen = "" if margen is None else (f"El precio está un <b>{num(abs(margen), 0, ' %')} {'por debajo' if margen > 0 else 'por encima'}</b> del valor base.")
    desc = numero(val.get("crecimiento_que_descuenta_pct"))
    txt_desc = "" if desc is None else f" Para justificar el precio de hoy, su flujo de caja libre tendría que crecer un <b>{num(desc, 1, ' %')} al año</b> durante 5 años."
    return f"""<section class="pag">{cabecera(d, emp, p, t)}
<h2>Los números frente a lo que pide cada uno</h2>
<table><tr><th>Qué</th><th class='n'>Tiene</th><th>Lo que pide</th><th>Quién lo pide</th><th class='n'>¿Cumple?</th></tr>{filas}</table>
<h3>Cuánto podría valer (flujos de caja descontados)</h3>
{grafico_valor(emp)}
<p>{txt_margen}{txt_desc}</p>
<div class="aviso"><b>Supuestos:</b> {e(val.get("supuestos") or "—")} Un cambio pequeño en los supuestos cambia mucho el valor: es una referencia, no una cifra exacta.</div>
{pie()}</section>"""


def sin_prefijo(t):
    """Quita «A la manera de X:» del principio: la ficha ya lleva el nombre."""
    t = (t or "").strip()
    if t.lower().startswith("a la manera de") and ":" in t[:60]:
        t = t.split(":", 1)[1].strip()
        t = t[:1].upper() + t[1:]
    return t


def ficha(v):
    razones = "".join(f"<li>{e(corta(r, 118))}</li>" for r in (v.get("razones") or [])[:3])
    pp = numero(v.get("precio_que_pagaria"))
    extra = f" · <b>Pagaría hasta {num(pp)}</b>" if pp else ""
    return (f'<div class="ficha"><div class="top">{avatar(v, 32)}<div style="flex:1"><div class="nom">{e(v.get("inversor"))}</div>'
            f'<div class="est">{e(v.get("estilo"))}</div></div><div style="text-align:right">{chip(v.get("voto") or "SIN VOTO", color_voto(v.get("voto")))}<br>{conf(v)}</div></div>'
            f'<p><b>{e(corta(sin_prefijo(v.get("frase")), 150))}</b></p><ul>{razones}</ul>'
            f'<div class="cam">Cambiaría su voto si: {e(corta(v.get("cambiaria"), 110))}{extra}</div></div>')


def pagina_fichas(d, emp, p, t, desde, hasta):
    vs = emp.get("votos", [])[desde:hasta]
    return f"""<section class="pag">{cabecera(d, emp, p, t)}
<h2>Las fichas ({desde + 1}-{min(hasta, len(emp.get("votos", [])))} de {len(emp.get("votos", []))})</h2>
<div class="rejilla">{''.join(ficha(v) for v in vs)}</div>
{pie()}</section>"""


def pagina_gestor(d, emp, p, t):
    g = emp.get("gestor") or {}
    lista = lambda xs: "".join(f"<li>{e(x)}</li>" for x in (xs or [])[:5])
    hitos = "".join(f"<tr><td class='n'><b>{e(h.get('fecha'))}</b></td><td>{e(h.get('que'))}</td></tr>" for h in (g.get("hitos") or [])[:5])
    ver = emp.get("veredicto") or "—"
    return f"""<section class="pag">{cabecera(d, emp, p, t)}
<h2>El gestor: el veredicto del consejo</h2>
<div class="gris"><div style="font-size:24px;font-weight:900;color:{color_veredicto(ver)}">{e(ver)}</div>
<div style="font-size:10px;color:{SUAVE};text-transform:uppercase;letter-spacing:.05em">Convicción {e(emp.get("conviccion") or "—")}</div>
<p style="margin:6px 0 0">{e(g.get("razonado"))}</p></div>
<div class="fila" style="margin-top:8px"><div><h3 style="color:{VERDE}">Lo mejor</h3><ul>{lista(g.get("a_favor"))}</ul></div>
<div><h3 style="color:{ROJO}">Lo peor</h3><ul>{lista(g.get("en_contra"))}</ul></div></div>
<h3>Riesgos</h3><ul>{lista(g.get("riesgos"))}</ul>
<h3>Qué cambiaría el veredicto</h3><ul>{lista(g.get("que_cambiaria"))}</ul>
{f'<div class="aviso" style="margin-top:8px"><b>Precio orientativo:</b> {e(g.get("precio_orientativo"))}</div>' if g.get("precio_orientativo") else ""}
{f"<h3>Fechas que vienen</h3><table>{hitos}</table>" if hitos else ""}
{pie()}</section>"""


def pagina_fuentes(d, emp, p, t):
    def dominio(u):
        return u.split("//")[-1].split("/")[0].replace("www.", "") if u else ""
    fuentes = d.get("fuentes", [])
    for em in d.get("empresas", []):
        fuentes = fuentes + em.get("fuentes", [])
    vistas, lis = set(), ""
    for x in fuentes:
        clave = (x.get("enlace") or x.get("nombre"))
        if not clave or clave in vistas:
            continue
        vistas.add(clave)
        lis += f"<li>{e(corta(x.get('nombre'), 80))}{(' · <a href=\"' + e(x['enlace']) + '\">' + e(dominio(x['enlace'])) + '</a>') if x.get('enlace') else ''}</li>"
    return f"""<section class="pag">{cabecera(d, emp, p, t)}
<h2>Cómo se ha hecho y fuentes</h2>
<div class="gris"><ul>
<li><b>Datos:</b> cotización, 5 años de precios, dividendos y cuentas anuales y trimestrales de Yahoo Finance (fuente pública, no oficial), con el precio, el beneficio y la deuda contrastados con una segunda fuente.</li>
<li><b>Métricas:</b> calculadas con un script a partir de esas cuentas; cada una con su cuenta.</li>
<li><b>Los 13:</b> cinco agentes de Claude a la vez, cada uno con los métodos publicados de sus inversores, buscando además en la web lo que no sale en los números.</li>
<li><b>El valor:</b> flujos de caja libre descontados a 10 años con tres escenarios y un crecimiento final del 2 %. En bancos, con la rentabilidad sobre el patrimonio.</li>
<li><b>El gestor:</b> junta los votos y los argumentos y da el veredicto, con lo que lo cambiaría.</li></ul></div>
<h3>Fuentes</h3>
<ul style="font-size:8.8px;line-height:1.32;columns:2;column-gap:18px">{lis}</ul>
<div class="aviso" style="margin-top:10px">Análisis educativo. Los inversores son métodos inspirados en lo que cada uno ha publicado, no ellos. No es asesoramiento financiero ni una recomendación
de compra o venta. Los datos tienen fecha y pueden cambiar. Antes de invertir, infórmate bien o consulta a un asesor registrado en la CNMV.</div>
{pie()}</section>"""


def pagina_comparacion(d, t):
    es = d.get("empresas", [])[:2]
    cols = ""
    for emp in es:
        af, esp, co, nota = marcador(emp)
        ver = emp.get("veredicto") or "—"
        cols += (f'<div class="tarjeta" style="border:1px solid {LINEA}"><div style="font-size:20px;font-weight:900">{e(emp.get("nombre"))}</div>'
                 f'<div style="color:{SUAVE};font-size:11px">{dinero(emp.get("precio"), emp.get("moneda"))} · {e(emp.get("fecha_precio"))}</div>'
                 f'<div style="font-size:19px;font-weight:900;color:{color_veredicto(ver)};margin:8px 0">{e(ver)}</div>{barra_marcador(af, esp, co, 300, 22)}'
                 f'<div style="font-size:10.5px;margin-top:5px">{af} a favor · {esp} a la espera · {co} en contra · nota <b>{num(nota, 0)}</b></div></div>')
    nombres = [v.get("inversor") for v in es[0].get("votos", [])] if es else []
    filas = ""
    for n in nombres:
        celdas = ""
        for emp in es:
            v = next((x for x in emp.get("votos", []) if x.get("inversor") == n), {})
            celdas += f"<td>{chip(v.get('voto') or '—', color_voto(v.get('voto')))} <span style='font-size:9px;color:{SUAVE}'>{e(corta(sin_prefijo(v.get('frase')), 70))}</span></td>"
        filas += f"<tr><td><b>{e(n)}</b></td>{celdas}</tr>"
    cab = "".join(f"<th>{e(x.get('nombre'))}</th>" for x in es)
    return f"""<section class="pag">{cabecera(d, None, 1, t)}
<h2>{e(d.get("titulo") or "Cara a cara")}</h2>
<div class="fila">{cols}</div>
<div class="gris" style="margin-top:9px"><p style="margin:0"><b>{e(d.get("comparacion"))}</b></p></div>
<table style="margin-top:9px"><tr><th>Inversor</th>{cab}</tr>{filas}</table>
{pie()}</section>"""


def construir_html(d):
    empresas = d.get("empresas", [])
    dos = len(empresas) > 1
    por_emp = 6
    total = (1 if dos else 0) + por_emp * len(empresas) + 1
    pags, p = [], 1
    if dos:
        pags.append(pagina_comparacion(d, total))
        p += 1
    for emp in empresas:
        pags += [pagina_portada(d, emp, p, total), pagina_consejo(d, emp, p + 1, total), pagina_numeros(d, emp, p + 2, total),
                 pagina_fichas(d, emp, p + 3, total, 0, 7), pagina_fichas(d, emp, p + 4, total, 7, 13), pagina_gestor(d, emp, p + 5, total)]
        p += por_emp
    pags.append(pagina_fuentes(d, empresas[-1] if empresas else None, p, total))
    titulo = d.get("titulo") or " · ".join(x.get("nombre", "") for x in empresas)
    return (f'<!doctype html><html lang="es"><head><meta charset="utf-8"><title>El consejo de los 13 · {e(titulo)}</title>'
            f"<style>{CSS}</style></head><body>{''.join(pags)}</body></html>")


def buscar_navegador():
    candidatos = []
    sistema = platform.system()
    if sistema == "Darwin":
        candidatos += [f"/Applications/{a}.app/Contents/MacOS/{a}" for a in ("Google Chrome", "Microsoft Edge", "Brave Browser", "Chromium")]
    elif sistema == "Windows":
        for base in (os.environ.get("PROGRAMFILES", r"C:\Program Files"), os.environ.get("PROGRAMFILES(X86)", r"C:\Program Files (x86)"),
                     os.environ.get("LOCALAPPDATA", "")):
            candidatos += [os.path.join(base, r"Google\Chrome\Application\chrome.exe"),
                           os.path.join(base, r"Microsoft\Edge\Application\msedge.exe"),
                           os.path.join(base, r"BraveSoftware\Brave-Browser\Application\brave.exe")]
    for nombre in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge", "brave-browser", "chrome", "msedge"):
        ruta = shutil.which(nombre)
        if ruta:
            candidatos.append(ruta)
    return next((c for c in candidatos if c and os.path.exists(c)), None)


def a_pdf(html_path, pdf_path):
    nav = buscar_navegador()
    if not nav:
        return False, "No he encontrado Chrome, Edge, Brave ni Chromium."
    with tempfile.TemporaryDirectory() as perfil:
        cmd = [nav, "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
               f"--user-data-dir={perfil}", "--no-pdf-header-footer", "--print-to-pdf-no-header",
               f"--print-to-pdf={pdf_path}", Path(html_path).resolve().as_uri()]
        try:
            subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=120)
        except subprocess.TimeoutExpired:
            return False, "El navegador tardó demasiado."
    ok = os.path.exists(pdf_path) and os.path.getsize(pdf_path) > 5000
    return ok, nav


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    datos = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    if isinstance(datos, dict) and "empresas" not in datos and datos.get("votos"):
        datos = {"fecha": datos.get("fecha"), "empresas": [datos], "fuentes": datos.get("fuentes", [])}
    pdf = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(sys.argv[1]).with_name("informe-inversores.pdf")
    html_path = pdf.with_suffix(".html")
    html_path.write_text(construir_html(datos), encoding="utf-8")
    ok, info = a_pdf(str(html_path), str(pdf))
    if ok:
        print(f"PDF: {pdf}\nHTML: {html_path}")
    else:
        print(f"HTML: {html_path}\nNo he podido crear el PDF ({info}). Abre el HTML en el navegador y usa Imprimir → Guardar como PDF.")


if __name__ == "__main__":
    main()
