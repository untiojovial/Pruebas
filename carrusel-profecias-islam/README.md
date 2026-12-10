# Las profecías del islam: por qué un acierto no demuestra que el Corán venga de Dios

Carrusel vertical de 10 láminas más 4 extra (1080 × 1920) para TikTok, en español de España.

## Archivos

| Archivo | Contenido |
|---|---|
| `laminas/01.png` … `laminas/14.png` | Las catorce láminas numeradas (11–14 son extras) |
| `carrusel-profecias-islam.pdf` | El carrusel en un PDF vectorial |
| `carrusel-profecias-islam.pptx` | Original editable, con notas de fuentes en cada lámina |
| `guion.md` | Guion para narrar en directo, por láminas (unas 1.980 palabras la parte principal, más las extras) |
| `textos-para-publicar.md` | Descripción de TikTok, comentario fijado y bibliografía enlazada |
| `src/carrusel.html` | HTML maestro: texto, maqueta y notas (`data-notes`) |
| `src/render.js` | Genera los PNG, el PDF y `layout.json` (Playwright + Chromium), y avisa de desbordes |
| `src/pptx.js` | Reconstruye el PPTX editable desde `layout.json` (pptxgenjs 4) |
| `fuentes-tipograficas/` | EB Garamond, Source Serif 4 y Noto Naskh Arabic (licencia OFL) |

## Láminas

1. Portada y desafío: el argumento en su mejor versión y la concesión inicial
2. Necesario y suficiente: la flecha invertida (afirmar el consecuente)
3. Las cuatro tesis, de A a D, y dónde está el círculo
4. La defensa probabilística y cuatro preguntas para ponerla a prueba
5. Pastores, edificios y Dubái (Muslim 8a)
6. Romanos: «FUERON DERROTADOS» / «VENCERÁN» (Corán 30:2–4)
7. El «punto más bajo»: traducción, lugar y altitud
8. El espejo con Jesús y el Templo (Mc 13,1–2)
9. Dos doctrinas contradictorias ante el mismo criterio (Dt 13 y 18)
10. Veredicto final
11. Extra: «Me lo acaba de decir Gabriel» (Bujari 3329; Muslim 314 y 315; Bujari 130)
12. Extra: el fallo, comprobado; objeciones y veredicto
13. Extra: «¿Cómo va a tener un hijo?» (Corán 6:101 y 72:3; Bujari 7439)
14. Extra: lo que confiesan los cristianos (Credo de 381, Lc 1,35, Catecismo 239)

## Regenerar

```bash
cd src
node render.js          # PNG, PDF y layout.json; avisa si algo sale de la zona segura (x 80–930, y 214–1482)
NODE_PATH=<node_modules con pptxgenjs@4> node pptx.js
```

## Criterios

- Las traducciones del árabe son propias y van marcadas. Las citas bíblicas son de la versión oficial de la CEE.
- No se combinan las versiones del hadiz. La datación tardía de Corán 30:2–4 (Tesei 2018) se presenta como una hipótesis discutida (Silverstein 2020).
- Se separan tres niveles: la lógica (la deducción es inválida), el criterio (es insuficiente) y la historia (vale lo que valgan las fuentes).
