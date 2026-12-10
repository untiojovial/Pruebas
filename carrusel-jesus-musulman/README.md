# Carrusel «¿Jesús era musulmán? El debate entre Adán y Moisés y el problema de la libertad»

Carrusel editorial de 10 láminas verticales (1080 × 1920) para TikTok: apologética católica con lectura directa de las fuentes.

## Contenido

| Archivo | Qué es |
|---|---|
| `laminas/01.png` … `laminas/10.png` | Las láminas, numeradas en orden de publicación |
| `carrusel-jesus-musulman.pdf` | El carrusel completo en PDF vectorial, con las fuentes incrustadas |
| `carrusel-jesus-musulman.pptx` | Original editable: dos diseños (portada y lámina), tema propio, notas con las fuentes de cada lámina |
| `textos-para-publicar.md` | Título, descripción, comentario fijado, comentarios de fuentes, bibliografía con enlaces y límites |
| `src/carrusel.html` | Maqueta maestra de la que salen el PNG, el PDF y el PPTX |
| `src/render.js` | Genera los PNG, el PDF y `src/layout.json` (medidas de cada bloque) |
| `src/pptx.js` | Reconstruye el PPTX a partir de `src/layout.json` |
| `fuentes-tipograficas/` | EB Garamond, Source Serif 4 y Noto Naskh Arabic, con su licencia OFL |

## Cómo regenerarlo

```bash
cd src
node render.js                     # requiere Playwright con Chromium
NODE_PATH=/ruta/a/node_modules node pptx.js   # requiere pptxgenjs@4.0.1 (npm install pptxgenjs@4.0.1)
```

`render.js` también comprueba que nada salga de la zona segura de TikTok (x 80–930, y 214–1482). Si algo se sale, lo avisa.

## Tipografía

- **EB Garamond** para títulos y citas.
- **Source Serif 4** (tamaño óptico 18) para el texto.
- **Noto Naskh Arabic** para las frases árabes.

Son instancias estáticas generadas desde las fuentes variables de Google Fonts. El estilo «Bold» corresponde al peso 600 (seminegrita). Las tres fuentes tienen licencia SIL Open Font License 1.1 sin nombres reservados.

Para que el PPTX se vea como las láminas, instala las fuentes de `fuentes-tipograficas/` antes de abrirlo.
