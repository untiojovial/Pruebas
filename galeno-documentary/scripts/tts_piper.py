#!/usr/bin/env python3
"""
Locución sintética con Piper (neuronal, local, voces de España con licencia abierta).

  python3 scripts/tts_piper.py --voz davefx            # todos los segmentos que falten
  python3 scripts/tts_piper.py --voz sharvard-f --ids c3-02 c3-03 --force
  python3 scripts/tts_piper.py --muestra               # muestras comparativas en output/muestras_voz/

Voces (descargadas en ~/.cache/piper o en --modelos):
  davefx       es_ES-davefx-medium     (hombre, CC0)
  sharvard-m   es_ES-sharvard-medium   (hombre, CC BY 3.0, speaker 0)
  sharvard-f   es_ES-sharvard-medium   (mujer,  CC BY 3.0, speaker 1)

Cadena de audio: 48 kHz mono → paso alto 70 Hz → leve presencia → compresión suave →
sala muy discreta → normalización a -18 LUFS (la mezcla final sube la voz y baja la música).
"""
import argparse, json, re, subprocess, sys, tempfile, wave, urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
NARR = RAIZ / "audio/narration"
HF = "https://huggingface.co/rhasspy/piper-voices/resolve/main/es/es_ES"
VOCES = {
    "davefx": ("davefx/medium/es_ES-davefx-medium", None),
    "sharvard-m": ("sharvard/medium/es_ES-sharvard-medium", 0),
    "sharvard-f": ("sharvard/medium/es_ES-sharvard-medium", 1),
}
# Cadena de voz (sin compresión dinámica agresiva): paso alto, ligera presencia, compresión suave y sala discreta.
FILTRO = ("aresample=48000,highpass=f=70,equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=2,"
          "acompressor=threshold=-22dB:ratio=2:attack=12:release=180,aecho=0.85:0.6:22|41:0.06|0.035")
OBJETIVO_LUFS = -18.0

def modelo(nombre: str, dir_modelos: Path) -> tuple[Path, int | None]:
    ruta, spk = VOCES[nombre]
    dir_modelos.mkdir(parents=True, exist_ok=True)
    onnx = dir_modelos / (Path(ruta).name + ".onnx")
    for ext in (".onnx", ".onnx.json"):
        dest = dir_modelos / (Path(ruta).name + ext)
        if not dest.exists():
            print("descargando", dest.name)
            urllib.request.urlretrieve(f"{HF}/{ruta}{ext}", dest)
    return onnx, spk

def preparar(texto: str, dic: dict) -> str:
    for k in sorted((k for k in dic if not k.startswith("_")), key=len, reverse=True):
        texto = re.sub(rf"(?<![\wÁÉÍÓÚáéíóúñÑ]){re.escape(k)}(?![\wÁÉÍÓÚáéíóúñÑ])", dic[k], texto)
    texto = texto.replace("«", "").replace("»", "").replace("—", ", ")
    return texto

def sintetizar(voice, spk, texto: str, salida: Path, ritmo: float):
    """Piper → filtro → normalización LINEAL en dos pasadas → fundidos y colchón de silencio (sin microcortes)."""
    import json as _j
    from piper import SynthesisConfig
    cfg = SynthesisConfig(speaker_id=spk, length_scale=ritmo, noise_scale=0.6, noise_w_scale=0.75, sentence_silence=0.42)
    with tempfile.TemporaryDirectory() as td:
        crudo, filt = Path(td) / "crudo.wav", Path(td) / "filt.wav"
        with wave.open(str(crudo), "wb") as wf:
            voice.synthesize_wav(texto, wf, syn_config=cfg)
        subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", str(crudo), "-af", FILTRO, "-ac", "1", "-ar", "48000", "-c:a", "pcm_f32le", str(filt)], check=True)
        med = subprocess.run(["ffmpeg", "-nostdin", "-i", str(filt), "-af", f"loudnorm=I={OBJETIVO_LUFS}:TP=-2:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
        m = _j.loads(med[med.rfind("{"):med.rfind("}") + 1])
        ln = (f"loudnorm=I={OBJETIVO_LUFS}:TP=-2:LRA=11:linear=true:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
              f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}")
        salida.parent.mkdir(parents=True, exist_ok=True)
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(filt)], capture_output=True, text=True).stdout)
        cadena = f"{ln},aresample=48000,adelay=80,afade=t=in:d=0.010,afade=t=out:st={dur + 0.08 - 0.03:.3f}:d=0.03,apad=pad_dur=0.15"
        subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", str(filt), "-af", cadena, "-ac", "1", "-ar", "48000", "-c:a", "pcm_s24le", str(salida)], check=True)

def segmentos() -> list[tuple[str, str]]:
    sb = json.loads((RAIZ / "script/storyboard.json").read_text(encoding="utf-8"))
    extra = json.loads((RAIZ / "script/chapters.json").read_text(encoding="utf-8")).get("textos_extra", [])
    return [(s["id"], s["narracion"]) for s in sb["segmentos"]] + [(e["id"], e["narracion"]) for e in extra]

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voz", default="davefx", choices=VOCES)
    ap.add_argument("--ritmo", type=float, default=1.07, help="length_scale: >1 más pausado")
    ap.add_argument("--ids", nargs="*")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--muestra", action="store_true")
    ap.add_argument("--modelos", default=str(Path.home() / ".cache/piper"))
    a = ap.parse_args()
    from piper import PiperVoice
    dic = json.loads((RAIZ / "scripts/pronunciacion.json").read_text(encoding="utf-8"))
    if a.muestra:
        texto = dict(segmentos())["c3-03"]
        for v in VOCES:
            onnx, spk = modelo(v, Path(a.modelos))
            sintetizar(PiperVoice.load(str(onnx)), spk, preparar(texto, dic), RAIZ / f"output/muestras_voz/{v}.wav", a.ritmo)
            print("✓ muestra", v)
        return
    onnx, spk = modelo(a.voz, Path(a.modelos))
    voice = PiperVoice.load(str(onnx))
    todos = segmentos()
    objetivo = [s for s in todos if (not a.ids or s[0] in a.ids)]
    hechos = 0
    for i, (sid, texto) in enumerate(objetivo, 1):
        out = NARR / f"{sid}.wav"
        if out.exists() and not a.force:
            continue
        sintetizar(voice, spk, preparar(texto, dic), out, a.ritmo)
        hechos += 1
        print(f"[{i}/{len(objetivo)}] {sid}", flush=True)
    (NARR / "VOZ.json").write_text(json.dumps({"motor": "Piper", "voz": a.voz, "modelo": onnx.name, "ritmo": a.ritmo,
        "licencia": "CC0" if a.voz == "davefx" else "CC BY 3.0 (Edinburgh DataShare, sharvard) — atribución obligatoria en créditos"}, indent=2, ensure_ascii=False))
    print(f"Sintetizados {hechos} segmentos con la voz {a.voz}")

if __name__ == "__main__":
    sys.exit(main())
