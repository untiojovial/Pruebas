#!/usr/bin/env python3
"""
Genera una cama musical original y sobria (pad modal en re dórico), sin muestras de terceros.
Salida: audio/music/ambiente.wav (48 kHz, estéreo, ~3 min, se repite en bucle bajo la voz).
"""
import wave
from pathlib import Path
import numpy as np

SR, DUR = 48000, 180.0
RAIZ = Path(__file__).resolve().parent.parent

def nota(f, t, env):
    # órgano suave: fundamental + armónicos impares atenuados
    return env * (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) + 0.12 * np.sin(2 * np.pi * 3 * f * t))

def main():
    t = np.arange(int(SR * DUR)) / SR
    acordes = [[146.83, 220.0, 293.66, 349.23], [130.81, 196.0, 261.63, 329.63], [116.54, 174.61, 233.08, 293.66], [130.81, 196.0, 246.94, 329.63]]
    L = np.zeros_like(t); R = np.zeros_like(t)
    seg = DUR / 12
    for k in range(12):
        ac = acordes[k % 4]
        ini, fin = k * seg, (k + 1) * seg + 6
        m = (t >= ini) & (t < fin)
        tt = t[m] - ini
        env = np.clip(tt / 5, 0, 1) * np.clip((fin - ini - tt) / 6, 0, 1)
        for i, f in enumerate(ac):
            s = nota(f, t[m], env) / len(ac)
            L[m] += s * (0.6 + 0.1 * i); R[m] += s * (0.9 - 0.1 * i)
    drone = 0.25 * np.sin(2 * np.pi * 73.42 * t) * (0.8 + 0.2 * np.sin(2 * np.pi * t / 23))
    L += drone; R += drone
    # fundido de bucle
    f = np.clip(np.minimum(t, DUR - t) / 4, 0, 1)
    est = np.stack([L * f, R * f], axis=1)
    est = est / np.max(np.abs(est)) * 0.5
    out = RAIZ / "audio/music/ambiente.wav"
    out.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((est * 32767).astype(np.int16).tobytes())
    print("✓", out)

if __name__ == "__main__":
    main()
