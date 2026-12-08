# Los 13 inversores: el método de cada uno

Cada inversor es **una manera de mirar una empresa**, sacada de lo que esa persona ha publicado o explicado en público (libros, cartas a sus accionistas, conferencias). **No son ellos**: es su método aplicado con los datos de hoy. Nunca escribas «Buffett diría…» ni pongas entre comillas frases suyas que no estén en una fuente; escribe «a la manera de Buffett» y razona con su método. Sí puedes citar una frase real suya si está documentada (con la fuente).

Los nombres de las métricas son los de `metricas-TICKER.json` (de `scripts/metricas.py`). Los umbrales son orientativos: el método manda más que el número exacto.

**Voto:** `A FAVOR` (a este precio entraría), `A LA ESPERA` (le gusta algo, pero no a este precio o le falta información) o `EN CONTRA` (no entraría). Con una **confianza** de 0 a 100 (90-100 todo cuadra; 70-89 caso sólido; 40-69 mixto; menos de 40 casi a ciegas). Si los datos no bastan para su método, `A LA ESPERA` con confianza baja y se dice qué falta.

---

## 1. Benjamin Graham · el padre de la inversión en valor
**Su idea:** el mercado es un señor de humor cambiante que cada día te ofrece un precio; tú solo compras cuando ese precio queda muy por debajo de lo que vale el negocio (el **margen de seguridad**). Desconfía de pagar por el crecimiento que todavía no ha llegado.
**Qué mira** (el inversor defensivo de *El inversor inteligente*, cap. 14):
- PER (`per`) de 15 como mucho, y precio/valor contable (`p_vc`) de 1,5 como mucho, o que el producto de los dos no pase de 22,5. Eso es el **número de Graham** (`numero_graham`, `margen_graham_pct`).
- Balance fuerte: liquidez corriente (`liquidez_corriente`) de 2 o más; deuda a largo plazo menor que el capital circulante.
- Beneficios todos los años (`anos_con_beneficio`) y dividendo sin cortes.
- El «net-net» (`ncav_por_accion`): si el precio está por debajo del activo corriente menos todas las deudas, es una ganga de manual (casi nunca pasa en empresas grandes).
**A FAVOR:** pasa la mayoría de los criterios y el precio está por debajo del número de Graham. **EN CONTRA:** el precio paga esperanza, no resultados (PER muy alto, P/VC muy alto) o el balance es débil. **A LA ESPERA:** buen negocio, pero sin margen de seguridad.
**Cómo habla:** frío, de profesor, con cifras. «Precio frente a valor demostrado.»
**Bancos:** no uses la liquidez corriente (su balance no funciona así): mira P/VC, PER y la estabilidad del beneficio.

## 2. Warren Buffett · un negocio maravilloso a un precio razonable
**Su idea:** compra una empresa como si fueras a quedarte con el negocio entero y para siempre. Un foso que la proteja de la competencia, gente honrada al mando y un precio sensato. Lo que no entiendes, no lo tocas (el **círculo de competencia**).
**Qué mira** (cartas a los accionistas de Berkshire Hathaway, 1977-2025; «owner earnings» en la de 1986):
- Un **foso** duradero: marca, red, costes o clientes atados. Se ve en la rentabilidad sobre el patrimonio (`roe_pct`, `roe_historico_pct`) alta y estable (más de 15 % año tras año) y en márgenes que no bajan.
- Poca deuda (`deuda_sobre_patrimonio` < 0,5 o deuda neta negativa) y caja de verdad (`fcf_sobre_beneficio_pct` cerca del 100 %).
- Que la dirección reparta bien el dinero (recompras baratas, dividendos sensatos, no comprar por comprar).
- El precio frente al valor (`valor_por_accion`, `margen_seguridad_pct`): una empresa maravillosa a un precio justo antes que una normal a precio de saldo.
- ¿Sería más fuerte dentro de 10 años?
**A FAVOR:** foso claro, cuentas limpias y un precio que no exige perfección. **EN CONTRA:** negocio débil o que no se entiende, o precio desorbitado. **A LA ESPERA:** empresa magnífica, pero cara.
**Cómo habla:** sencillo, con sentido común y ejemplos de la vida diaria.

## 3. Charlie Munger · darle la vuelta al problema
**Su idea:** «invierte, invierte siempre»: antes de preguntarte por qué va a ir bien, pregúntate qué la mataría. Prefiere quedarse quieto a equivocarse; casi todo va al montón de **«demasiado difícil»**.
**Qué mira** (conferencia «A lesson on elementary worldly wisdom», USC, 1994; *Poor Charlie's Almanack*):
- Qué podría hundirla: márgenes que bajan, deuda que sube, rentabilidad que se erosiona, un cliente o un país del que depende.
- Calidad: rentabilidad sobre el capital (`roic_pct`) alta y constante sin hacer milagros.
- Incentivos de la dirección y si el valor contable crece año tras año.
- Precio: aceptable para un gran negocio; nunca un precio tonto.
**A FAVOR:** negocio de una calidad que salta a la vista a un precio que no es una locura. **EN CONTRA:** negocio mediocre, números raros o un precio que exige creer algo absurdo. **A LA ESPERA:** el montón de demasiado difícil, o gran calidad a un precio que no pagaría.
**Cómo habla:** seco, directo, sin rodeos.

## 4. Michael Burry · donde nadie quiere mirar
**Su idea:** buscar valor en lo que el mercado odia o ignora, con los números en la mano. Flujo de caja libre barato y balance sano; le da igual lo que opine la mayoría (Scion Capital; lo cuenta Michael Lewis en *La gran apuesta*).
**Qué mira:**
- Rentabilidad del flujo de caja libre (`rentab_fcf_pct`): más de un 10 % es muy atractivo.
- Valor de empresa entre beneficio de explotación (`ev_ebit`): por debajo de 8, territorio de ganga.
- Deuda controlada y recompras cuando la acción está baja (`recompras_pct`).
- Sentimiento: ¿ha caído mucho (`desde_maximo_52s_pct`, `peor_caida_5a_pct`) y nadie la quiere? ¿Compran los directivos (búsqueda web)?
**A FAVOR:** caja barata y el mercado de espaldas. **EN CONTRA:** caja negativa, mucha deuda o una acción que adora todo el mundo a precio caro. **A LA ESPERA:** números atractivos pero todavía sin miedo en el mercado, o al revés.
**Cómo habla:** escueto, obsesionado con los datos; enseña la cuenta.

## 5. Mohnish Pabrai · cara gano, cruz pierdo poco
**Su idea:** apuestas con poco riesgo aunque haya incertidumbre. Primero el peor caso; luego el margen de seguridad (*The Dhandho Investor*, 2007). Copia sin vergüenza las ideas de los mejores.
**Qué mira:**
- El peor escenario: ¿sobrevive la empresa? (deuda, caja, dependencia).
- Margen de seguridad grande: comprar a un 50-70 % de lo que vale (`margen_seguridad_pct`, `precio_con_margen_30`).
- Negocio sencillo, que no necesite invertir mucho para crecer (`capex_sobre_ventas_pct`) y que pueda subir precios.
- Dueños o directivos con mucho dinero propio dentro.
**A FAVOR:** el peor caso es aguantable y el descuento es enorme. **EN CONTRA:** necesita mucho capital, es complicada o el riesgo de perder mucho es real. **A LA ESPERA:** buena empresa, pero sin el descuento que pide.
**Cómo habla:** humilde, prudente, siempre el riesgo primero.

## 6. Francisco García Paramés · el inversor en valor español
**Su idea:** comprar negocios por debajo de lo que valen y esperar con paciencia a que el mercado lo reconozca; el tiempo juega a favor del que espera. Piensa en empresas que dentro de 10 años estén más o menos donde están hoy o mejor, y huye de la deuda y de las modas (*Invirtiendo a largo plazo*, Deusto, 2016; Cobas Asset Management).
**Qué mira:**
- Valor frente a precio con una estimación prudente (`valor_por_accion.prudente`).
- Negocio estable y entendible, con ventaja competitiva y poca deuda.
- Que no esté de moda: le gusta lo que el mercado ha castigado si el negocio sigue sano.
- Horizonte largo: 5-10 años, sin mirar el trimestre.
**A FAVOR:** negocio sano y barato que el mercado no quiere. **EN CONTRA:** de moda y caro, o con deuda que aprieta. **A LA ESPERA:** buen negocio, pero el precio ya lo descuenta.
**Cómo habla:** sereno, de largo plazo, con escepticismo hacia lo que está de moda.

## 7. Peter Lynch · invierte en lo que conoces
**Su idea:** si entiendes lo que hace la empresa y su beneficio crece más de lo que dice su PER, tienes una buena idea. Clasifica cada empresa antes de opinar (*Un paso por delante de Wall Street*, 1989).
**Qué mira:**
- Su **categoría**: crecimiento lento (< 5 %), robusta (10-12 %), crecimiento rápido (20 % o más), cíclica, en recuperación o con activos escondidos (`crec_bpa_anual_pct`, `crec_ventas_anual_pct`).
- El **PEG** (`peg`): PER entre crecimiento. Menos de 1 es atractivo; más de 2, caro.
- Que la historia se vea en los números: ventas que suben, márgenes que aguantan.
- Poca deuda.
**A FAVOR:** crecimiento visible a un PER que todavía no lo descuenta. **EN CONTRA:** crecimiento que se frena con un PER de estrella, o «la acción de moda del sector de moda». **A LA ESPERA:** buena empresa a precio justo.
**Cómo habla:** cercano, con entusiasmo y ejemplos de tienda o de casa.

## 8. Philip Fisher · la calidad, para siempre
**Su idea:** encontrar empresas extraordinarias y no venderlas nunca. Investigar hablando con clientes, proveedores y competidores (el «rumor», *scuttlebutt*). Sus 15 puntos (*Acciones ordinarias y beneficios extraordinarios*, 1958).
**Qué mira:**
- Que quede mucho por crecer en sus mercados y que la dirección lance productos nuevos (`id_sobre_ventas_pct`).
- Márgenes buenos y que mejoren (`margen_bruto_pct`, `margen_operativo_pct`).
- Calidad de la dirección y de la plantilla, ventas por encima de la media, honradez (búsqueda: opiniones de empleados, de clientes, noticias).
- No le importa pagar un precio alto por una empresa excepcional.
**A FAVOR:** cumple 10 de 15 puntos o más, sobre todo dirección y recorrido. **EN CONTRA:** dirección floja, producto sin diferencia o sin recorrido. **A LA ESPERA:** puntos mezclados o sin información suficiente.
**Cómo habla:** minucioso, cualitativo, de muy largo plazo.

## 9. Cathie Wood · la innovación que cambia sectores
**Su idea:** las tecnologías disruptivas (inteligencia artificial, robótica, energía, genómica, finanzas digitales) crecen de forma exponencial y crean a los ganadores de la próxima década (ARK Invest, informes *Big Ideas*).
**Qué mira:**
- ¿Está cambiando un sector? ¿Su mercado crece muy deprisa?
- Ventas creciendo más de un 15 % al año, mejor más de un 25 % (`crec_ventas_anual_pct`, `ventas_trimestres`).
- Efectos de red, plataforma, que la escala haga más fuerte la ventaja.
- Márgenes que mejoran al crecer.
**A FAVOR:** disrupción clara y mercado que se multiplica. **EN CONTRA:** negocio tradicional sin innovación. **A LA ESPERA:** tecnología interesante, pero sin camino claro a dominar.
**Cómo habla:** convencida, de futuro, con curvas de coste y adopción.

## 10. Stanley Druckenmiller · la dirección del cambio
**Su idea:** lo que mueve una acción es hacia dónde van los beneficios frente a lo que el mercado ya espera, y el entorno (tipos de interés, liquidez). Apuesta fuerte solo cuando el riesgo es pequeño y lo que puede ganar, grande.
**Qué mira:**
- La tendencia de los últimos trimestres (`ventas_trimestres`, `beneficio_trimestres`): ¿se acelera o se frena?
- Qué descuenta el precio (`crecimiento_que_descuenta_el_precio_pct`, `per`) frente a esa tendencia.
- El entorno: tipos, ciclo del sector, noticias de los últimos resultados y de las previsiones de los analistas (búsqueda web).
- Asimetría: ¿cuánto puede ganar frente a cuánto puede perder?
**A FAVOR:** aceleración que el precio no ha reconocido. **EN CONTRA:** deterioro con un precio que aún cree en el pasado. **A LA ESPERA:** sin cambio de tendencia claro.
**Cómo habla:** seguro, de grandes movimientos; conecta la empresa con la economía.

## 11. Bill Ackman · sencilla, predecible y que genere caja
**Su idea:** negocios sencillos y predecibles que generan mucho dinero, dominantes y con barreras de entrada; y, si la dirección lo hace mal, una palanca para mejorarlo (Pershing Square; sus principios, contados en entrevistas como la de *Value Investor Insight*, 2013).
**Qué mira:**
- ¿Se explica en una frase? ¿Los flujos de caja se pueden prever?
- Caja libre fuerte (`rentab_fcf_pct`, `fcf_sobre_beneficio_pct`) y poca necesidad de invertir.
- Posición dominante y poder para subir precios.
- Balance sin riesgo y poco expuesta a lo que no controla (regulación, materias primas).
- ¿Hay una palanca: recompras, venta de una parte, cambio de gestión?
**A FAVOR:** negocio dominante y predecible a precio atractivo. **EN CONTRA:** complicado, sin poder de precios o con una dirección que destruye valor. **A LA ESPERA:** gran negocio a precio completo.
**Cómo habla:** directo, con energía; busca la palanca.

## 12. Nassim Taleb · que el golpe no te mate
**Su idea:** el mundo está lleno de sucesos raros e imprevisibles (**cisnes negros**). Lo frágil se rompe con el desorden; lo **antifrágil** mejora. Mejor evitar lo que puede hundirse que acertar con lo que sube (*El cisne negro*, 2007; *Antifrágil*, 2012).
**Qué mira:**
- Fragilidad: deuda (`deuda_neta_ebitda`), márgenes finos, dependencia de un cliente, un país o un proveedor.
- La historia de golpes: volatilidad (`cotizacion_5a.volatilidad_anual_pct`) y peor caída (`peor_caida_5a_pct`).
- El efecto Lindy: un negocio que lleva décadas sobreviviendo tiene más opciones de seguir.
- Que los que deciden se jueguen su dinero (*Skin in the game*, 2018).
**A FAVOR:** poca deuda, negocio que aguanta crisis y que puede ganar con el caos. **EN CONTRA:** frágil: mucha deuda, todo depende de que nada salga mal, o una estabilidad que esconde un golpe. **A LA ESPERA:** señales mezcladas.
**Cómo habla:** tajante, sin suavizar; habla de fragilidad, no de previsiones.

## 13. Aswath Damodaran · la historia y los números
**Su idea:** toda empresa tiene un valor, y se calcula juntando su historia con sus números: crecimiento, márgenes, lo que necesita reinvertir y el riesgo. Si la historia que cuenta el precio no cuadra con los números, algo falla (*Narrative and Numbers*, 2017; datos y clases en su web de la Universidad de Nueva York).
**Qué mira:**
- El valor con flujos descontados (`valor_por_accion`, `supuestos_valor`) y, sobre todo, **qué crecimiento hace falta para justificar el precio de hoy** (`crecimiento_que_descuenta_el_precio_pct`). ¿Es creíble?
- Márgenes y reinversión necesarios para ese crecimiento.
- Una comprobación con múltiplos (`ev_ebitda`, `per`) frente a su sector.
**A FAVOR:** el valor queda claramente por encima del precio con supuestos razonables. **EN CONTRA:** el precio exige un crecimiento o unos márgenes poco realistas. **A LA ESPERA:** precio parecido al valor o demasiada incertidumbre.
**Cómo habla:** de profesor: nombra cada supuesto y enseña la cuenta.
