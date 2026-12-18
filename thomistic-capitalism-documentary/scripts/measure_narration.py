#!/usr/bin/env python3
"""
Mide la locución real y sincroniza el montaje con ella.

Coloque un archivo por segmento en audio/narration/<id-segmento>.(wav|mp3|m4a|flac).
El script normaliza a WAV 48 kHz, mide su duración con ffprobe y escribe:
  - src/data/duraciones.json   (id -> segundos): cada escena dura lo que dura su voz (+ respiración)
  - src/data/audio_manifest.json (qué segmentos tienen voz; si hay música de fondo)
"""
import json, subprocess
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
NARR = RAIZ / "audio/narration"

def dur(p: Path) -> float:
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(p)], capture_output=True, text=True, check=True)
    return float(out.stdout.strip())

def escribir(p: Path, texto: str):
    if not p.exists() or p.read_text() != texto:
        p.write_text(texto)

def main():
    duraciones, ids = {}, []
    for p in sorted(NARR.iterdir()) if NARR.exists() else []:
        if p.suffix.lower() not in (".wav", ".mp3", ".m4a", ".flac") or p.name.startswith("."):
            continue
        wav = p.with_suffix(".wav")
        if p.suffix.lower() != ".wav":
            subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", str(p), "-ar", "48000", "-ac", "1", str(wav)], check=True)
        duraciones[wav.stem] = round(dur(wav), 3)
        ids.append(wav.stem)
    musica = (RAIZ / "audio/music/ambiente.wav").exists()
    # escribir sólo si cambia el contenido: así el render incremental no rehace partes sin motivo
    escribir(RAIZ / "src/data/duraciones.json", json.dumps(duraciones, indent=2, ensure_ascii=False))
    escribir(RAIZ / "src/data/audio_manifest.json", json.dumps({"musica": musica, "narracion": sorted(set(ids))}, indent=2))
    print(f"Segmentos con locución: {len(ids)} · música de fondo: {'sí' if musica else 'no'}")

if __name__ == "__main__":
    main()
