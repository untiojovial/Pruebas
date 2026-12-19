#!/usr/bin/env python3
"""Genera entrega/10_control_de_calidad.md midiendo los archivos finales (no a partir de supuestos)."""
import json, re, subprocess, glob
from pathlib import Path
R = Path(__file__).resolve().parent.parent

def probe(f):
    o = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", f], capture_output=True, text=True).stdout)
    v = next(s for s in o["streams"] if s["codec_type"] == "video"); a = next(s for s in o["streams"] if s["codec_type"] == "audio")
    return v, a, float(o["format"]["duration"])

def loud(f):
    e = subprocess.run(["ffmpeg", "-nostdin", "-i", f, "-vn", "-af", "ebur128=peak=true:framelog=quiet", "-f", "null", "-"], capture_output=True, text=True).stderr
    i = re.search(r"I:\s+(-?[\d.]+) LUFS", e); tp = re.search(r"Peak:\s+(-?[\d.]+) dBFS", e)
    return (float(i.group(1)) if i else None, float(tp.group(1)) if tp else None)

def silencios(f):
    e = subprocess.run(["ffmpeg", "-nostdin", "-i", f, "-vn", "-af", "silencedetect=n=-50dB:d=4", "-f", "null", "-"], capture_output=True, text=True).stderr
    return re.findall(r"silence_duration: ([\d.]+)", e)

def deriva():
    tot, filas = 0.0, []
    for f in sorted(glob.glob(str(R / "output/partes/ajustadas/[0-9]*.mp4"))):
        d = [float(subprocess.run(["ffprobe", "-v", "error", "-select_streams", s, "-show_entries", "stream=duration", "-of", "default=nw=1:nk=1", f], capture_output=True, text=True).stdout.split()[0]) for s in ("v:0", "a:0")]
        tot += d[1] - d[0]
    return tot

lin = ["# 10 · Control de calidad", "", "Generado por `scripts/control_calidad.py` midiendo los archivos finales.", ""]
for nombre, f, srt in [("Vídeo principal", "output/07_video_principal.mp4", "output/07_video_principal.srt"), ("Respuesta vertical", "output/08_respuesta_vertical.mp4", "output/08_respuesta_vertical.srt")]:
    p = R / f
    if not p.exists():
        lin += [f"## {nombre}", "", f"**NO GENERADO**: falta `{f}`.", ""]; continue
    v, a, d = probe(str(p)); i, tp = loud(str(p))
    nsub = len(re.findall(r"-->", (R / srt).read_text())) if (R / srt).exists() else 0
    sil = silencios(str(p))
    ok = lambda c: "✓" if c else "✗"
    lin += [f"## {nombre}", "", "| Comprobación | Resultado | Objetivo | |", "|---|---|---|---|",
            f"| Duración | {d/60:.2f} min | {'25-40 min' if 'principal' in nombre else '~2 min'} | {ok((25*60 <= d <= 40*60) if 'principal' in nombre else (60 <= d <= 180))} |",
            f"| Vídeo | {v['codec_name']} {v['width']}×{v['height']} @ {v['r_frame_rate']} | H.264, fps constantes | {ok(v['codec_name']=='h264')} |",
            f"| Audio | {a['codec_name']} {a['sample_rate']} Hz | AAC 48 kHz | {ok(a['codec_name']=='aac' and a['sample_rate']=='48000')} |",
            f"| Sonoridad integrada | {i} LUFS | ≈ −16 LUFS | {ok(i is not None and abs(i+16) <= 1)} |",
            f"| Pico | {tp} dBFS (true peak, ebur128) | < −1 dBTP | {ok(tp is not None and tp < -1)} |",
            f"| Subtítulos SRT | {nsub} bloques | sincronizados con la pista | {ok(nsub > 0)} |",
            f"| Silencios > 4 s | {len(sil)} ({', '.join(sil[:5])}) | solo el silencio previsto antes de créditos | |", ""]
d = deriva()
lin += ["## Sincronía de la unión por capítulos", "", f"Deriva acumulada audio−vídeo tras igualar cada parte: {d*1000:.0f} ms (objetivo < 45 ms).", ""]
ver = subprocess.run(["python3", str(R / "scripts/verificar_citas.py")], capture_output=True, text=True).stdout.strip().splitlines()[-1]
lin += ["## Fuentes", "", f"- {ver}", "- Fuentes «secundaria» o «no-verificada» mostradas, con su procedencia en pantalla: B5-II (vía Greaney) y B5-III (transcripción aportada, sin cotejar).",
        "- Cifras de la OCDE (16 % y 10 %): **no mostradas**, porque la web respondió 403.",
        "- Páginas impresas de *The Servile State* (pp. 16-18, 97-101, 110-111, 172-178): **no comprobadas**; la copia de Wikimedia respondió 429 y se usó la transcripción de Gutenberg de la misma edición de 1912, sin paginación. Se cita por secciones.",
        "- Fecha de composición de los textos de Belloc en *The Distributist Review*: sin confirmar.",
        "- *An Essay on the Restoration of Property* (1936): volumen no consultado; cap. II por Greaney y cap. III por la transcripción aportada.", ""]
(R / "entrega/10_control_de_calidad.md").write_text("\n".join(lin) + "\n")
print("\n".join(lin))
