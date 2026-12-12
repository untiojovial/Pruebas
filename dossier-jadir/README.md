# El muchacho que mató al-Jaḍir (Corán 18:74–82) · dossier de fuentes

**`dossier-jadir.pdf`** (A4, 42 págs.) responde a tres preguntas sobre el muchacho: ¿era niño o joven?, ¿era inocente?, ¿por qué lo mató al-Jaḍir? Contiene:

- una recapitulación;
- 40 fichas de cita, cada una con el árabe completo, una traducción propia al español y la referencia;
- anexos con el texto íntegro de las 17 entradas de tafsir y los 5 hadices consultados.

## Fuentes
- **Tafsir:** al-Ṭabarī, Ibn Kaṯīr, al-Qurṭubī, al-Baghawī y al-Saʿdī, sacados de la API de quran.com.
- **Hadiz:** al-Bujārī n.º 3401, 4725 y 4726, y Abū Dāwūd n.º 4705 y 4706, sacados de fawazahmed0/hadith-api.
- **Corán:** quran.com, con el texto `text_imlaei`.

Los JSON descargados están en `fuentes/`.

## Cómo se genera
```
python3 -I src/build.py .   # fuentes/ + src/plantilla.html -> src/dossier.html y src/control-citas.txt
node src/render.js          # src/dossier.html -> dossier-jadir.pdf
```
El script `build.py` recorta cada cita árabe del texto original descargado: busca un marcador de inicio y otro de fin, comparando sin vocales ni espacios. Así el árabe nunca se teclea a mano. Si un marcador no aparece, el script se detiene con un error.

Tipografías (licencia SIL OFL 1.1): Noto Naskh Arabic, EB Garamond y Source Serif 4, en `fuentes-tipograficas/`.
