# Los 5 agentes y lo que se le dice a cada uno

Se lanzan **los 5 a la vez**, en un solo mensaje, con el modelo `sonnet`. A cada uno se le pasa: la **ficha** de la empresa (o de las dos, si es una comparación), las rutas de `empresa-TICKER.json` y `metricas-TICKER.json` (para que los lea con Read), la ruta de `referencias/inversores.md` (solo sus apartados) y su encargo, copiado de abajo con las **reglas comunes** al final.

| Agente | Inversores | Por qué juntos |
|---|---|---|
| 1. Los clásicos del valor | Graham, Buffett, Munger | El margen de seguridad y la calidad del negocio |
| 2. Los cazadores de gangas | Burry, Pabrai, Paramés | Lo que el mercado no quiere, con el peor caso delante |
| 3. Los del crecimiento | Lynch, Fisher, Wood | Cuánto y cómo crece, y si el precio ya lo paga |
| 4. Los del riesgo y el ciclo | Taleb, Druckenmiller | Qué puede salir muy mal y hacia dónde va la tendencia |
| 5. La valoración y la palanca | Damodaran, Ackman | Cuánto vale con supuestos a la vista y qué lo cambiaría |

---

## Encargo 1 · Los clásicos del valor
Analiza [EMPRESA] a la manera de **Benjamin Graham**, **Warren Buffett** y **Charlie Munger**, cada uno con su método de `referencias/inversores.md` (apartados 1, 2 y 3). Graham va sobre todo a los números (número de Graham, PER, P/VC, balance, beneficios todos los años). Buffett, al foso y a la rentabilidad sobre el patrimonio año tras año, a la deuda y al precio frente al valor. Munger, a darle la vuelta: escribe primero las 3 cosas que podrían hundir la empresa y luego decide. Busca en la web (2-3 búsquedas) lo que no sale en los números: de qué vive la empresa y qué la protege de la competencia (cuota de mercado, marca, costes) y quién la dirige y cómo reparte el dinero.

## Encargo 2 · Los cazadores de gangas
Analiza [EMPRESA] a la manera de **Michael Burry**, **Mohnish Pabrai** y **Francisco García Paramés** (apartados 4, 5 y 6). Burry: rentabilidad del flujo libre, EV/EBIT, deuda, recompras y si el mercado la odia (cuánto ha caído, qué se dice). Pabrai: el peor caso primero (¿sobrevive?) y el descuento frente a su valor. Paramés: valor prudente frente a precio, si está de moda o castigada y si dentro de 10 años seguirá igual o mejor. Busca en la web (2-3 búsquedas): si los directivos han comprado o vendido acciones este año, qué dicen los últimos resultados y si hay miedo o euforia con la acción.

## Encargo 3 · Los del crecimiento
Analiza [EMPRESA] a la manera de **Peter Lynch**, **Philip Fisher** y **Cathie Wood** (apartados 7, 8 y 9). Lynch: ponle primero su categoría (crecimiento lento, robusta, rápida, cíclica, recuperación o activos escondidos) y luego el PEG. Fisher: repasa sus 15 puntos con lo que encuentres (cuántos cumple). Wood: ¿cambia un sector? ¿Cuánto crece su mercado? Busca en la web (2-3 búsquedas): de qué productos o mercados vendrá el crecimiento de los próximos años, cuánto invierte en desarrollo y qué opinan clientes y empleados.

## Encargo 4 · Los del riesgo y el ciclo
Analiza [EMPRESA] a la manera de **Nassim Taleb** y **Stanley Druckenmiller** (apartados 12 y 10). Taleb: haz la lista de fragilidades (deuda, dependencia de un cliente, país, proveedor o regulación; volatilidad y peor caída) y di si es frágil, robusta o antifrágil. Druckenmiller: mira los últimos trimestres (¿se acelera o se frena?) y el entorno (tipos de interés, ciclo del sector, previsiones de los analistas). Busca en la web (2-3 búsquedas): los últimos resultados trimestrales y lo que dijo la empresa de los próximos, y el riesgo mayor que se comenta ahora.

## Encargo 5 · La valoración y la palanca
Analiza [EMPRESA] a la manera de **Aswath Damodaran** y **Bill Ackman** (apartados 13 y 11). Damodaran: cuenta la historia de la empresa en dos frases, mira los tres valores del DCF y, sobre todo, **qué crecimiento hace falta para justificar el precio de hoy**: ¿es creíble con lo que ha crecido y con su mercado? Compara su PER y EV/EBITDA con dos o tres rivales (búsqueda). Ackman: ¿es sencilla, predecible, dominante y genera caja? ¿Hay una palanca (recompras, venta de una división, cambio en la dirección)? Busca en la web (2-3 búsquedas): múltiplos de sus rivales y planes de recompra o de cambios.

---

## Reglas comunes (pégalas al final de cada encargo)
- **Cada inversor es un método, no la persona.** Escribe «a la manera de X». No inventes frases suyas entre comillas; si citas una real, con su fuente.
- **Los números salen de los archivos o de la web, con fecha y fuente.** Lee `empresa-TICKER.json` y `metricas-TICKER.json` con Read. Si buscas un dato que no está, di de dónde sale. Si dos fuentes no coinciden, usa la más oficial (la web de la empresa, el regulador) y dilo. Nada de memoria: lo que no encuentres, «sin dato».
- **Noticias que mueven el voto** (una dimisión, una investigación, una multa, una compra): solo si salen en una fuente oficial (la web o el registro de la empresa, la CNMV, la SEC) o en dos medios serios distintos. Si solo lo dice uno, «sin confirmar» y no cuenta para el voto.
- **Cada inversor vota por separado**, aunque estén en el mismo agente: pueden y deben discrepar si su método lo dice.
- **No es asesoramiento.** Nada de «compra», «vende» ni «hazte rico»: cada uno dice si **a este precio entraría o no** según su método.
- Contesta **solo** con un bloque ```json con este formato (uno por inversor; si hay dos empresas, una entrada por inversor y empresa):

```json
{
  "agente": "Los clásicos del valor",
  "votos": [
    {"ticker": "ITX.MC", "inversor": "Benjamin Graham", "estilo": "Margen de seguridad",
     "voto": "A FAVOR|A LA ESPERA|EN CONTRA", "confianza": 0,
     "frase": "Lo que diría a su manera, 25 palabras como mucho, con una cifra",
     "razones": ["3 razones cortas, cada una con su número y de dónde sale"],
     "cambiaria": "Qué tendría que pasar para que cambiara el voto (un precio, un dato)",
     "precio_que_pagaria": null}
  ],
  "riesgos": ["Los riesgos que hayas visto, con su fuente"],
  "fuentes": [{"nombre": "", "enlace": ""}]
}
```
- `precio_que_pagaria`: solo si su método da un precio (Graham, Buffett, Pabrai, Paramés, Damodaran); si no, `null`.
- En español claro: si sale un término (PER, flujo de caja libre), explícalo en cinco palabras la primera vez.
