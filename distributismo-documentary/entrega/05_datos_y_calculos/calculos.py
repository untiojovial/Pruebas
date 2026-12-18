#!/usr/bin/env python3
"""Cálculos reproducibles del vídeo. Todos los supuestos marcados FICTICIO son didácticos."""
import csv, sys
filas = []
def r(id_, concepto, valor, unidad, procedencia, operacion):
    filas.append(dict(id=id_, concepto=concepto, valor=valor, unidad=unidad, procedencia=procedencia, operacion=operacion))

# Prueba 1 · denominadores (FICTICIO)
pe, pn, ge, gn = 5, 500, 100, 50_000
r('P1-a', 'Tasa de error tienda familiar', pe / pn * 100, '%', 'FICTICIO', '5 / 500 × 100')
r('P1-b', 'Tasa de error gran comercio', ge / gn * 100, '%', 'FICTICIO', '100 / 50.000 × 100')
r('P1-c', 'Errores absolutos (grande/pequeña)', ge / pe, 'veces', 'FICTICIO', '100 / 5')
r('P1-d', 'Tasa (pequeña/grande)', (pe / pn) / (ge / gn), 'veces', 'FICTICIO', '1,0 / 0,2')

# Prueba 2 · Teresa (FICTICIO; no es la tarifa de Belloc)
vecino, cadena, grav, apoyo = 160_000, 200_000, 30_000, 190_000
r('P2-a', 'Máximo de la cadena tras el gravamen', cadena - grav, '€', 'FICTICIO', '200.000 − 30.000')
r('P2-b', 'Oferta del vecino con apoyo mutual', apoyo, '€', 'FICTICIO', 'supuesto')
r('P2-c', 'Pérdida máxima de Teresa frente a sin medida (con apoyo)', cadena - apoyo, '€', 'FICTICIO', '200.000 − 190.000 (cota; el precio real depende de la negociación)')

# Prueba 3 · dos fincas (FICTICIO)
fijo, ahorro, a1, a2 = 12_000, 200, 30, 40
r('P3-a', 'Ahorro finca 30 acres', a1 * ahorro, '€/año', 'FICTICIO', '30 × 200')
r('P3-b', 'Ahorro finca 40 acres', a2 * ahorro, '€/año', 'FICTICIO', '40 × 200')
exc = (a1 + a2) * ahorro - fijo
r('P3-c', 'Excedente conjunto antes de coordinación', exc, '€/año', 'FICTICIO', '70 × 200 − 12.000')
for k, (coop, fus) in {'barata': (500, 1_500), 'cara': (2_500, 1_500)}.items():
    r(f'P3-coop-{k}', f'Excedente neto cooperativa ({k})', exc - coop, '€/año', 'FICTICIO', f'{exc} − {coop}')
    r(f'P3-fus-{k}', f'Excedente neto fusión (escenario {k})', exc - fus, '€/año', 'FICTICIO', f'{exc} − {fus}')

# Prueba 5 · Clara (HIPOTÉTICO; no es recomendación de inversión)
caida = 0.75
r('P5-a', 'Pérdida con 24.000 € en el empleador', 24_000 * caida, '€', 'HIPOTÉTICO', '24.000 × 0,75')
r('P5-b', 'Pérdida con 3.000 € en el empleador', 3_000 * caida, '€', 'HIPOTÉTICO', '3.000 × 0,75')

# Datos reales (verificados en la fuente)
r('D1', 'Riqueza neta del 5 % más rico (zona euro, 2T 2023)', '>43', '%', 'BCE, nota 8-1-2024 (experimental)', 'lectura directa')
r('D2', 'Hogares con negocio por cuenta propia (España, 2024)', 9.1, '%', 'Banco de España, DO 2610, 4.1.3', 'lectura directa')
r('D3', 'Variación frente a 2022', -1.8, 'pp', 'Banco de España, DO 2610, 4.1.3', 'lectura directa')

w = csv.DictWriter(sys.stdout, fieldnames=list(filas[0]))
w.writeheader(); w.writerows(filas)
