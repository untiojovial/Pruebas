#!/usr/bin/env python3
"""
Control de audio: microcortes, chasquidos, saturación y bordes abruptos.

  python3 scripts/audio_qa.py clips              # cada audio/narration/*.wav
  python3 scripts/audio_qa.py pista RUTA.wav     # una pista completa (voz montada o mezcla)

Microcorte: tramo de 5-80 ms casi en silencio (< -60 dBFS) con voz clara justo antes y después (> -32 dBFS).
Chasquido: salto entre muestras consecutivas > 0,25 en una zona de poca energía (RMS local < 0,05).
"""
import subprocess, sys, json
from pathlib import Path
import numpy as np

SR = 48000
def cargar(p):
    raw = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)

def db(x): return 20 * np.log10(np.maximum(x, 1e-9))

def analizar(x):
    w = int(0.005 * SR)                                  # ventanas de 5 ms
    n = len(x) // w
    rms = np.sqrt(np.mean(x[: n * w].reshape(n, w) ** 2, axis=1)); d = db(rms)
    silencio = d < -60
    micro = []
    i = 0
    while i < n:
        if silencio[i]:
            j = i
            while j < n and silencio[j]: j += 1
            largo = (j - i) * 5
            if 5 <= largo <= 80 and i >= 8 and j + 8 <= n and d[i - 8:i].max() > -32 and d[j:j + 8].max() > -32:
                micro.append(round(i * 0.005, 3))
            i = j
        else: i += 1
    dif = np.abs(np.diff(x))
    loc = np.sqrt(np.convolve(x ** 2, np.ones(480) / 480, mode="same"))[1:]
    clicks = np.where((dif > 0.25) & (loc < 0.05))[0]
    clip = int(np.sum(np.abs(x) > 0.995))
    borde_ini = float(db(np.sqrt(np.mean(x[: int(0.02 * SR)] ** 2))))
    borde_fin = float(db(np.sqrt(np.mean(x[-int(0.02 * SR):] ** 2))))
    return dict(dur=round(len(x) / SR, 2), microcortes=micro, chasquidos=len(clicks), saturadas=clip, inicio_dBFS=round(borde_ini, 1), fin_dBFS=round(borde_fin, 1), pico_dBFS=round(float(db(np.abs(x).max())), 1))

if __name__ == "__main__":
    modo = sys.argv[1]
    if modo == "clips":
        tot = dict(micro=0, clicks=0, sat=0, bordes=0); malos = []
        for p in sorted(Path("audio/narration").glob("*.wav")):
            r = analizar(cargar(p))
            b = r["inicio_dBFS"] > -50 or r["fin_dBFS"] > -50
            tot["micro"] += len(r["microcortes"]); tot["clicks"] += r["chasquidos"]; tot["sat"] += r["saturadas"]; tot["bordes"] += b
            if r["microcortes"] or r["chasquidos"] or r["saturadas"] or b: malos.append((p.stem, r))
        print(json.dumps(tot)); [print(m) for m in malos[:40]]
    else:
        print(json.dumps(analizar(cargar(sys.argv[2])), indent=1))
