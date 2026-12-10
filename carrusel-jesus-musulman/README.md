# Carrusel «¿Jesús era musulmán? No. El hadiz de Adán y Moisés lo desmiente»

Carrusel editorial de 29 láminas verticales (1080 × 1920) para TikTok: refutación en silogismos de la tesis de que Jesús era musulmán, con las fuentes citadas completas.

El eje es el hadiz de Adán y Moisés (Bujari 6614 y Muslim 2652c): Adán gana la disputa alegando que su pecado estaba escrito, y el Profeta le da la victoria. Frente a eso, la Torá, los profetas, Jesús, los apóstoles y la Iglesia enseñan que el pecado es del hombre y que la excusa no vale. Conclusión: no hay continuidad profética; Mahoma no es profeta del Dios de Moisés y de Jesús, y Jesús no era musulmán.

## Contenido

| Archivo | Qué es |
|---|---|
| `laminas/01.png` … `laminas/29.png` | Las láminas, numeradas en orden de publicación |
| `carrusel-jesus-musulman.pdf` | El carrusel completo en PDF vectorial, con las fuentes incrustadas |
| `carrusel-jesus-musulman.pptx` | Original editable: dos diseños (portada y lámina), tema propio, seis secciones y, en las notas de cada diapositiva, las fuentes de esa lámina |
| `textos-para-publicar.md` | Título, descripción, comentario fijado, comentarios de fuentes, el argumento en esqueleto, un encargo listo para pedírselo a Claude, objeciones previsibles con respuesta, bibliografía con enlaces y notas de precisión |
| `anexo-fuentes.md` | Todos los textos citados, completos: el texto de cada lámina, el árabe de cada hadiz con su cadena, el árabe de cada versículo del Corán, los pasajes bíblicos enteros y el griego, el latín de Trento, Orange y Tomás de Aquino, y el capítulo del decreto de la *Wāsiṭiyya* |
| `src/carrusel.html` | Maqueta maestra de la que salen el PNG, el PDF y el PPTX. Cada lámina lleva sus notas (`data-notes`) y, si abre sección, su nombre (`data-section`) |
| `src/render.js` | Genera los PNG, el PDF y `src/layout.json` (medidas y texto de cada bloque) |
| `src/pptx.js` | Reconstruye el PPTX a partir de `src/layout.json` |
| `fuentes-tipograficas/` | EB Garamond, Source Serif 4 y Noto Naskh Arabic, con su licencia OFL |

## Estructura

| Láminas | Sección |
|---|---|
| 1–3 | Planteamiento: portada, la pretensión del Corán (42:13, 3:52, 3:3) y el silogismo I |
| 4–9 | El hadiz de Adán y Moisés: Bujari 6614, Muslim 2652c, las demás versiones, el silogismo del hadiz, la salida de Ibn Taymiyya y el Génesis |
| 10–17 | El decreto en el islam: Muslim 8, Bujari 3208, Muslim 2647, 2653, 2657 y 2662, Corán 6:125, 7:179, 11:118–119 y 32:13, la *Wāsiṭiyya* y el silogismo II |
| 18–22 | Moisés, los profetas y Jesús: Dt 30, Ez 18, Sir 15, los Evangelios y los apóstoles |
| 23–26 | La Iglesia y las objeciones: Trento, Orange y el Catecismo; «la Biblia también predestina»; «la Biblia está corrompida» |
| 27–29 | Conclusión: cotejo, silogismo III y reto |

## Cómo regenerarlo

```bash
cd src
node render.js                     # requiere Playwright con Chromium
NODE_PATH=/ruta/a/node_modules node pptx.js   # requiere pptxgenjs@4.0.1 (npm install pptxgenjs@4.0.1)
```

`render.js` comprueba que nada salga de la zona segura de TikTok (x 80–930, y 214–1482) ni del marco de cada lámina, y que los antetítulos y títulos no pasen de las líneas previstas. Si todo cabe, escribe «Sin desbordes.».

`pptx.js` se niega a construir el PPTX si alguna lámina no tiene notas o si la primera no abre sección. Con la variable opcional `APPLY_THEME=<ruta a apply_theme.js>` escribe además los colores del tema en el archivo.

`anexo-fuentes.md` se generó a partir de copias descargadas de las fuentes que enlaza; no lo regeneran estos scripts.

## Tipografía

- **EB Garamond** para títulos, citas y griego.
- **Source Serif 4** (tamaño óptico 18) para el texto.
- **Noto Naskh Arabic** para el árabe.

Son instancias estáticas generadas desde las fuentes variables de Google Fonts. El estilo «Bold» corresponde al peso 600 (seminegrita). Las tres fuentes tienen licencia SIL Open Font License 1.1 sin nombres reservados.

Para que el PPTX se vea como las láminas, instala las fuentes de `fuentes-tipograficas/` antes de abrirlo.
