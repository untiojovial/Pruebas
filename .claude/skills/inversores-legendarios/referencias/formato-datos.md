# Formatos

Importes en números, sin símbolo (59.66). Porcentajes como número (12.5 = 12,5 %). Fechas `dd-mm-aaaa`. Lo que no se sepa, `null`: el informe pone «—».

## `ajustes-TICKER.json` (opcional, Fase 1)
Cifras comprobadas que mandan sobre las de `datos.py` (por ejemplo, porque la empresa acaba de presentar resultados y la fuente aún no los tiene). Solo lo que hayas comprobado, con su fuente en `notas`:
```json
{"beneficio_ttm": 6500000000, "fcf_ttm": 7100000000, "crecimiento_5a_pct": 7,
 "notas": "Beneficio de los últimos 12 meses con los resultados de 9 meses del 03-12-2026 (nota de prensa de la empresa)."}
```
Claves posibles: `precio`, `acciones`, `beneficio_ttm`, `fcf_ttm`, `ebit_ttm`, `ebitda_ttm`, `patrimonio`, `deuda_neta`, `crecimiento_5a_pct` (lo que esperas que crezca el flujo libre los próximos 5 años, si tienes un motivo para no usar la historia) y `notas`.

## La parte de cada agente (Fase 2)
Está en `referencias/agentes.md` (reglas comunes).

## `datos.json` (Fase 3, lo lee `scripts/informe.py`)
```json
{
  "fecha": "06-12-2026",
  "titulo": "Inditex ante los 13 inversores",
  "empresas": [
    {
      "ticker": "ITX.MC", "nombre": "Inditex", "bolsa": "Bolsa de Madrid", "sector": "Moda",
      "que_hace": "Una frase: de qué vive",
      "precio": 59.66, "moneda": "EUR", "fecha_precio": "04-12-2026",
      "veredicto": "INTERESANTE A ESTE PRECIO|BUENA EMPRESA, PRECIO EXIGENTE|EL CONSEJO SE DIVIDE|NO PASA EL FILTRO",
      "conviccion": "ALTA|MEDIA|BAJA",
      "frase": "El veredicto en 25 palabras como mucho, con una cifra",
      "marcador": {"a_favor": 0, "a_la_espera": 0, "en_contra": 0, "nota": 0},
      "votos": [{"inversor": "Benjamin Graham", "estilo": "Margen de seguridad", "voto": "EN CONTRA", "confianza": 80,
                 "frase": "", "razones": ["", "", ""], "cambiaria": "", "precio_que_pagaria": null}],
      "metricas_clave": [{"que": "PER", "valor": "29,0", "explicacion": "veces el beneficio que pagas", "pide": "15 como mucho", "quien": "Graham", "cumple": false}],
      "valor": {"prudente": 36.95, "base": 45.81, "optimista": 56.75, "margen_pct": -30.2,
                "supuestos": "Flujo libre medio de 7.100 M €, crece un 7 % 5 años y luego un 2 %; rentabilidad pedida del 9 %.",
                "crecimiento_que_descuenta_pct": 11.9},
      "gestor": {
        "razonado": "3-4 frases: por qué ese veredicto, juntando a los 13",
        "a_favor": ["Lo mejor, con cifra"], "en_contra": ["Lo peor, con cifra"],
        "riesgos": ["Riesgo con fuente"],
        "que_cambiaria": ["A qué precio o con qué dato cambiaría el veredicto"],
        "precio_orientativo": "Por debajo de X € la mayoría la vería con margen (no es un consejo)",
        "hitos": [{"fecha": "11-03-2027", "que": "Resultados anuales"}]
      },
      "cotizacion": {"rentabilidad_1a_pct": 8.7, "rentabilidad_5a_anual_pct": 16.0, "volatilidad_anual_pct": 21.2, "peor_caida_5a_pct": -29.5, "max_52": 60.8, "min_52": 48.29}
    }
  ],
  "comparacion": "Solo si hay dos empresas: 3-4 frases con cuál prefiere el consejo y por qué",
  "fuentes": [{"nombre": "", "enlace": ""}]
}
```

- **Marcador:** cuenta de los 13 votos y `nota` de 0 a 100 = media de (A FAVOR = 100, A LA ESPERA = 50, EN CONTRA = 0) ponderada por la confianza de cada uno.
- **Veredicto** (lo decides tú como gestor, no solo con la cuenta): `INTERESANTE A ESTE PRECIO` (la mayoría entraría y hay margen de seguridad), `BUENA EMPRESA, PRECIO EXIGENTE` (gustan el negocio y los números, pero no el precio), `EL CONSEJO SE DIVIDE` (bandos parecidos con buenos argumentos), `NO PASA EL FILTRO` (la mayoría no entraría ni barata).
- `metricas_clave`: 8-12 filas, las que más pesan en los votos, cada una con lo que pide un inversor y si lo cumple.
- Los 13 votos van en el mismo orden que `referencias/inversores.md`.
