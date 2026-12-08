#!/usr/bin/env python3
"""Calcula las métricas que usan los 13 inversores a partir de empresa-TICKER.json (de datos.py).

Uso: python3 metricas.py empresa-TICKER.json [--ajustes ajustes.json] [--descuento 9] [--banco]

  --ajustes   JSON con cifras comprobadas que mandan sobre las de la fuente, por ejemplo
              {"precio": 59.66, "acciones": 3116366768, "beneficio_ttm": 6500000000,
               "fcf_ttm": 7000000000, "crecimiento_5a_pct": 8, "notas": "beneficio de los 9 meses de 2026, nota de prensa del 03-12"}
  --descuento rentabilidad que se le pide a la acción, en % (por defecto 9; 10-11 para empresas de más riesgo)
  --banco     banco o aseguradora: no se usa el flujo de caja ni el balance corriente (se valora con el ROE)

Escribe metricas-TICKER.json al lado y enseña una tabla corta. Todas las cifras llevan la cuenta en «como».
"""
import json, math, sys
from pathlib import Path


def arg(nombre, defecto=None):
    if nombre in sys.argv:
        i = sys.argv.index(nombre)
        return sys.argv[i + 1] if i + 1 < len(sys.argv) and not sys.argv[i + 1].startswith("--") else True
    return defecto


def serie(d, campo):
    return [p["valor"] for p in d["anual"].get(campo, []) if p.get("valor") is not None]


def ultimo(d, campo):
    s = serie(d, campo)
    return s[-1] if s else None


def cagr(a, b, anos):
    if not a or not b or a <= 0 or b <= 0 or anos <= 0:
        return None
    return (b / a) ** (1 / anos) - 1


def pct(x, dec=1):
    return None if x is None else round(x * 100, dec)


def r(x, dec=2):
    return None if x is None else round(x, dec)


def dcf(fcf0, g1, gt, k, anos=10):
    """Valor de hoy de 10 años de flujo libre (g1 los 5 primeros, bajando a gt) más el valor final."""
    if not fcf0 or fcf0 <= 0 or k <= gt:
        return None
    total, f = 0.0, fcf0
    for t in range(1, anos + 1):
        g = g1 if t <= 5 else g1 - (g1 - gt) * (t - 5) / 5
        f *= 1 + g
        total += f / (1 + k) ** t
    final = f * (1 + gt) / (k - gt)
    return total + final / (1 + k) ** anos


def crecimiento_implicito(fcf0, valor_mercado, gt, k):
    """Qué crecimiento anual de los 5 primeros años hace que el DCF dé justo el precio de hoy."""
    if not fcf0 or fcf0 <= 0 or not valor_mercado:
        return None
    lo, hi = -0.5, 1.0
    for _ in range(80):
        mid = (lo + hi) / 2
        v = dcf(fcf0, mid, gt, k)
        if v is None:
            return None
        lo, hi = (mid, hi) if v < valor_mercado else (lo, mid)
    return (lo + hi) / 2


def main():
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    ruta = Path(sys.argv[1])
    d = json.loads(ruta.read_text(encoding="utf-8"))
    aj = json.loads(Path(arg("--ajustes")).read_text(encoding="utf-8")) if arg("--ajustes") else {}
    k = float(arg("--descuento", 9)) / 100
    banco = bool(arg("--banco", False))
    gt = 0.02  # crecimiento para siempre: más o menos la inflación objetivo

    precio = aj.get("precio", d.get("precio"))
    acciones = aj.get("acciones", d.get("acciones"))
    mcap = precio * acciones if precio and acciones else None
    aviso_moneda = d.get("moneda_informes") and d.get("moneda_cotizacion") and d["moneda_informes"] != d["moneda_cotizacion"]

    ventas = serie(d, "TotalRevenue")
    benef = serie(d, "NetIncomeCommonStockholders")
    fcfs = serie(d, "FreeCashFlow")
    patr = serie(d, "StockholdersEquity")
    ttm = lambda c: (d.get("ttm", {}).get(c) or [{}])[-1].get("valor")
    ni = aj.get("beneficio_ttm") or ttm("NetIncomeCommonStockholders") or (benef[-1] if benef else None)
    fcf = aj.get("fcf_ttm") or ttm("FreeCashFlow") or (fcfs[-1] if fcfs else None)
    ebit = aj.get("ebit_ttm") or ultimo(d, "EBIT") or ultimo(d, "OperatingIncome")
    ebitda = aj.get("ebitda_ttm") or ttm("EBITDA") or ultimo(d, "EBITDA")
    eq = aj.get("patrimonio", patr[-1] if patr else None)
    deuda = ultimo(d, "TotalDebt") or 0
    caja = ultimo(d, "CashCashEquivalentsAndShortTermInvestments") or 0
    deuda_neta = aj.get("deuda_neta", (deuda - caja) if (deuda or caja) else ultimo(d, "NetDebt"))
    ev = mcap + deuda_neta if mcap is not None and deuda_neta is not None and not banco else None
    bpa = ni / acciones if ni and acciones else None
    vc = eq / acciones if eq and acciones else None
    n = len(ventas)

    m = {"ticker": d["ticker"], "nombre": d["nombre"], "precio": precio, "moneda": d.get("moneda_cotizacion"),
         "fecha_precio": d.get("fecha_precio"), "ultimo_ejercicio": d.get("ultimo_ejercicio"), "banco": banco,
         "descuento_pct": k * 100, "como": {}, "avisos": list(d.get("avisos", []))}
    como = m["como"]
    if aviso_moneda:
        m["avisos"].append("Moneda distinta entre cotización e informes: las ratios de precio no valen hasta convertir.")
    if aj.get("notas"):
        m["avisos"].append("Ajustes comprobados: " + aj["notas"])

    m["capitalizacion"] = r(mcap, 0); como["capitalizacion"] = "precio × acciones"
    m["per"] = r(precio / bpa, 1) if bpa and bpa > 0 else None; como["per"] = "precio ÷ beneficio por acción (últimos 12 meses o último año)"
    m["bpa"] = r(bpa, 3)
    m["p_vc"] = r(precio / vc, 2) if vc and vc > 0 else None; como["p_vc"] = "precio ÷ patrimonio por acción"
    m["vc_por_accion"] = r(vc, 2)
    if len(patr) >= 2 and benef:
        m["roe_pct"] = pct(benef[-1] / ((patr[-1] + patr[-2]) / 2)); como["roe_pct"] = "beneficio del último año ÷ patrimonio medio"
    m["roe_historico_pct"] = [pct(b / e) for b, e in zip(benef, patr) if e]
    tasa = ultimo(d, "TaxRateForCalcs") or 0.25
    ic = ultimo(d, "InvestedCapital")
    if ebit and ic and not banco:
        m["roic_pct"] = pct(ebit * (1 - tasa) / ic); como["roic_pct"] = "beneficio de explotación después de impuestos ÷ capital invertido"
    for nom, campo in (("margen_bruto", "GrossProfit"), ("margen_operativo", "OperatingIncome"), ("margen_neto", "NetIncomeCommonStockholders")):
        s = serie(d, campo)
        if s and ventas and len(s) == len(ventas):
            m[nom + "_pct"] = [pct(a / b) for a, b in zip(s, ventas)]
    m["anos"] = [p["fecha"][:4] for p in d["anual"].get("TotalRevenue", [])]
    if n >= 2:
        m["crec_ventas_anual_pct"] = pct(cagr(ventas[0], ventas[-1], n - 1)); como["crec_ventas_anual_pct"] = f"crecimiento anual compuesto de {n - 1} años"
    if len(benef) >= 2:
        m["crec_beneficio_anual_pct"] = pct(cagr(benef[0], benef[-1], len(benef) - 1))
    acc_s = serie(d, "OrdinarySharesNumber")
    if len(acc_s) >= 2:
        m["cambio_acciones_pct"] = pct(acc_s[-1] / acc_s[0] - 1); como["cambio_acciones_pct"] = "acciones de hoy frente a las del primer año (negativo = recompra)"
    rd = ultimo(d, "ResearchAndDevelopment")
    if rd and ventas:
        m["id_sobre_ventas_pct"] = pct(rd / ventas[-1])
    g_bpa = cagr(benef[0], benef[-1], len(benef) - 1) if len(benef) >= 2 else None
    if acc_s and len(acc_s) == len(benef) and len(benef) >= 2:
        g_bpa = cagr(benef[0] / acc_s[0], benef[-1] / acc_s[-1], len(benef) - 1)
    m["crec_bpa_anual_pct"] = pct(g_bpa)
    if m["per"] and g_bpa and g_bpa > 0:
        g_peg = min(g_bpa, 0.25)
        m["peg"] = r(m["per"] / (g_peg * 100), 2)
        como["peg"] = "PER ÷ crecimiento anual del beneficio por acción (Lynch)" + (" — crecimiento recortado al 25 %: el de estos años no se puede repetir" if g_bpa > 0.25 else "")
        if g_bpa > 0.40:
            m["avisos"].append(f"El beneficio por acción ha crecido un {g_bpa * 100:.0f} % al año: es excepcional y no sirve para proyectar. El PEG usa un 25 %.")
    m["deuda_neta"] = r(deuda_neta, 0)
    if not banco:
        if eq:
            m["deuda_sobre_patrimonio"] = r(deuda / eq, 2); como["deuda_sobre_patrimonio"] = "deuda total ÷ patrimonio"
        if ebitda and deuda_neta is not None:
            m["deuda_neta_ebitda"] = r(deuda_neta / ebitda, 2)
        ac, pc = ultimo(d, "CurrentAssets"), ultimo(d, "CurrentLiabilities")
        if ac and pc:
            m["liquidez_corriente"] = r(ac / pc, 2); como["liquidez_corriente"] = "activo corriente ÷ pasivo corriente (Graham pide 2)"
            pas = ultimo(d, "TotalLiabilitiesNetMinorityInterest")
            if pas and acciones:
                m["ncav_por_accion"] = r((ac - pas) / acciones, 2); como["ncav_por_accion"] = "(activo corriente − todo el pasivo) ÷ acciones (el «net-net» de Graham)"
        if fcf and mcap:
            m["rentab_fcf_pct"] = pct(fcf / mcap); como["rentab_fcf_pct"] = "flujo de caja libre ÷ capitalización"
        if ev and ebit and ebit > 0:
            m["ev_ebit"] = r(ev / ebit, 1); como["ev_ebit"] = "(capitalización + deuda neta) ÷ beneficio de explotación"
        if ev and ebitda and ebitda > 0:
            m["ev_ebitda"] = r(ev / ebitda, 1)
        capex = abs(ultimo(d, "CapitalExpenditure") or 0)
        if capex and ventas:
            m["capex_sobre_ventas_pct"] = pct(capex / ventas[-1])
        if fcfs and benef and len(fcfs) == len(benef):
            m["fcf_sobre_beneficio_pct"] = [pct(f / b) if b else None for f, b in zip(fcfs, benef)]
    divp = abs(ultimo(d, "CashDividendsPaid") or 0)
    recompra = abs(ultimo(d, "RepurchaseOfCapitalStock") or 0)
    if d.get("dividendo_12m_por_accion") and precio:
        m["rentab_dividendo_pct"] = pct(d["dividendo_12m_por_accion"] / precio); como["rentab_dividendo_pct"] = "dividendos de los últimos 12 meses ÷ precio"
    if divp and benef:
        m["pay_out_pct"] = pct(divp / benef[-1])
    if recompra and mcap:
        m["recompras_pct"] = pct(recompra / mcap); como["recompras_pct"] = "recompras del último año ÷ capitalización"
    if bpa and vc and bpa > 0 and vc > 0:
        m["numero_graham"] = r(math.sqrt(22.5 * bpa * vc), 2); como["numero_graham"] = "√(22,5 × beneficio por acción × patrimonio por acción): lo máximo que pagaría Graham"
        m["margen_graham_pct"] = pct(1 - precio / m["numero_graham"])
    m["anos_con_beneficio"] = f"{sum(1 for b in benef if b > 0)} de {len(benef)}"

    # Valor intrínseco
    g_hist = cagr(ventas[0], ventas[-1], n - 1) if n >= 2 else None
    g_base = aj.get("crecimiento_5a_pct")
    g_base = g_base / 100 if g_base is not None else max(0.0, min(g_hist if g_hist is not None else 0.04, 0.15))
    esc = {"prudente": max(0.0, g_base - 0.04), "base": g_base, "optimista": min(g_base + 0.04, 0.25)}
    m["supuestos_valor"] = {"crecimiento_5a_pct": {k2: pct(v) for k2, v in esc.items()}, "crecimiento_final_pct": gt * 100,
                            "rentabilidad_pedida_pct": k * 100,
                            "punto_de_partida": "flujo de caja libre de los últimos 12 meses" if not banco else "patrimonio y ROE"}
    valores = {}
    if not banco and fcf and fcf > 0 and acciones:
        base_fcf = fcf
        if len(fcfs) >= 3 and aj.get("fcf_ttm") is None:
            base_fcf = (sum(fcfs[-3:]) / 3 + fcf) / 2  # suaviza un año raro
            m["supuestos_valor"]["punto_de_partida"] = "media del flujo libre de los 3 últimos años y de los últimos 12 meses"
        for nombre, g in esc.items():
            v = dcf(base_fcf, g, gt, k)
            vpa = (v - (deuda_neta or 0)) / acciones if v else None
            valores[nombre] = r(vpa, 2) if vpa and vpa > 0 else None
        if not valores.get("base") or base_fcf < 0.02 * (mcap or 1):
            valores = {}
            m["avisos"].append("El flujo de caja libre es pequeño para su tamaño (empresa que invierte mucho: eléctrica, infraestructuras…): el DCF no sirve aquí. Valora con EV/EBITDA, dividendo y PER frente a su historia.")
        gi = crecimiento_implicito(base_fcf, mcap + (deuda_neta or 0) if mcap else None, gt, k)
        m["crecimiento_que_descuenta_el_precio_pct"] = pct(gi) if valores else None
        como["crecimiento_que_descuenta_el_precio_pct"] = "crecimiento anual del flujo libre en 5 años que justifica el precio de hoy (DCF al revés)"
    elif banco and eq and acciones and patr:
        roe_s = [b / e for b, e in zip(benef[-3:], patr[-3:]) if e]
        roe = sum(roe_s) / len(roe_s) if roe_s else None
        if roe:
            for nombre, ajuste in (("prudente", -0.02), ("base", 0), ("optimista", 0.02)):
                v = eq * (roe + ajuste - gt) / (k - gt)
                valores[nombre] = r(v / acciones, 2) if v > 0 else None
            m["supuestos_valor"]["roe_medio_pct"] = pct(roe)
            como["valor_banco"] = "patrimonio × (ROE − crecimiento) ÷ (rentabilidad pedida − crecimiento)"
    m["valor_por_accion"] = valores
    if valores.get("base"):
        m["margen_seguridad_pct"] = pct(1 - precio / valores["base"]); como["margen_seguridad_pct"] = "1 − precio ÷ valor base"
        m["precio_con_margen_30"] = r(valores["base"] * 0.7, 2); como["precio_con_margen_30"] = "valor base × 0,7 (margen de seguridad del 30 %)"
    m["cotizacion_5a"] = d.get("cotizacion_5a", {})
    m["rango_52_semanas"] = [d.get("min_52_semanas"), d.get("max_52_semanas")]
    if precio and d.get("max_52_semanas"):
        m["desde_maximo_52s_pct"] = pct(precio / d["max_52_semanas"] - 1)
    q = d.get("trimestres", {}).get("TotalRevenue", [])
    if len(q) >= 2:
        m["ventas_trimestres"] = [{"fecha": p["fecha"], "valor": p["valor"]} for p in q]
    qn = d.get("trimestres", {}).get("NetIncomeCommonStockholders", [])
    if qn:
        m["beneficio_trimestres"] = [{"fecha": p["fecha"], "valor": p["valor"]} for p in qn]

    sal = ruta.with_name(ruta.name.replace("empresa-", "metricas-"))
    sal.write_text(json.dumps(m, ensure_ascii=False, indent=1), encoding="utf-8")

    f = lambda x, s="": "—" if x is None else f"{x}{s}"
    print(f"{m['nombre']} · {precio} {m['moneda']} ({m['fecha_precio']}) · descuento {k * 100:.0f} %{' · BANCO' if banco else ''}")
    print(f"  PER {f(m['per'])} · P/VC {f(m['p_vc'])} · ROE {f(m.get('roe_pct'), ' %')} · ROIC {f(m.get('roic_pct'), ' %')} · PEG {f(m.get('peg'))}")
    print(f"  Ventas {f(m.get('crec_ventas_anual_pct'), ' %')}/año · BPA {f(m.get('crec_bpa_anual_pct'), ' %')}/año · márgenes op. {m.get('margen_operativo_pct')}")
    print(f"  Deuda/patrimonio {f(m.get('deuda_sobre_patrimonio'))} · deuda neta/EBITDA {f(m.get('deuda_neta_ebitda'))} · liquidez {f(m.get('liquidez_corriente'))}")
    print(f"  FCF yield {f(m.get('rentab_fcf_pct'), ' %')} · EV/EBIT {f(m.get('ev_ebit'))} · dividendo {f(m.get('rentab_dividendo_pct'), ' %')} · recompras {f(m.get('recompras_pct'), ' %')}")
    print(f"  Número de Graham {f(m.get('numero_graham'))} (margen {f(m.get('margen_graham_pct'), ' %')}) · net-net {f(m.get('ncav_por_accion'))}")
    print(f"  Valor por acción {valores} · margen de seguridad {f(m.get('margen_seguridad_pct'), ' %')} · el precio descuenta {f(m.get('crecimiento_que_descuenta_el_precio_pct'), ' %')}/año")
    c5 = m["cotizacion_5a"]
    print(f"  Cotización: 1 año {f(c5.get('rentabilidad_1a_pct'), ' %')} · 5 años {f(c5.get('rentabilidad_5a_anual_pct'), ' %')}/año · volatilidad {f(c5.get('volatilidad_anual_pct'), ' %')} · peor caída {f(c5.get('peor_caida_5a_pct'), ' %')}")
    for a in m["avisos"]:
        print("  ⚠️ ", a)
    print(f"  → {sal}")


if __name__ == "__main__":
    main()
