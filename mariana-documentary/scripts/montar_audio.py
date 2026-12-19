#!/usr/bin/env python3
"""
Monta la banda sonora completa SIN pasar por AAC por capítulos (origen típico de microcortes en las uniones):
  1. voz: cada audio/narration/<id>.wav colocado en su fotograma exacto (48 kHz, float);
  2. música: cama original en bucle con fundidos, atenuada bajo la voz (sidechain);
  3. mezcla y normalización LINEAL en dos pasadas a -16 LUFS / -1,5 dBTP;
  4. une con el vídeo (copiado, sin recodificar).
Uso: python3 scripts/montar_audio.py VIDEO_SIN_AUDIO.mp4 SALIDA.mp4 [creditos_s=75]
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np

R = Path(__file__).resolve().parent.parent
SR, FPS = 48000, 30
def run(*a, **k): return subprocess.run(list(a), check=True, **k)
def cargar(p):
    return np.frombuffer(run("ffmpeg", "-nostdin", "-loglevel", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-", capture_output=True).stdout, np.float32)
def guardar(x, p):
    run("ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_f32le", str(p), input=x.astype(np.float32).tobytes())

def main():
    video, salida = sys.argv[1], sys.argv[2]
    cred = float(sys.argv[3]) if len(sys.argv) > 3 else 75.0
    sb = json.loads((R / "script/storyboard.json").read_text())["segmentos"]
    fin = sb[-1]["inicio_frame"] + sb[-1]["duracion_frames"]
    total = int(round((fin / FPS + cred) * SR))
    voz = np.zeros(total, np.float32)
    for s in sb:
        x = cargar(R / f"audio/narration/{s['id']}.wav")
        i = int(round(s["inicio_frame"] / FPS * SR)); lim = int(round(s["duracion_frames"] / FPS * SR))
        if len(x) > lim: sys.exit(f"ERROR {s['id']}: la voz ({len(x)/SR:.2f}s) excede su escena ({lim/SR:.2f}s)")
        voz[i:i + len(x)] += x
    tmp = R / "output/tmp"; tmp.mkdir(parents=True, exist_ok=True)
    guardar(voz, tmp / "voz.wav")
    dur = total / SR
    # música con ducking + mezcla (en float, sin recodificar)
    fc = (f"[1:a]aresample={SR},aloop=loop=-1:size=2e9,atrim=0:{dur:.3f},afade=t=in:d=4,afade=t=out:st={dur-6:.3f}:d=6,volume=0.20,pan=mono|c0=0.5*c0+0.5*c1[m];"
          f"[0:a]asplit=2[v][sc];[m][sc]sidechaincompress=threshold=0.02:ratio=8:attack=25:release=900:makeup=1[md];"
          f"[v][md]amix=inputs=2:duration=first:normalize=0[out]")
    run("ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", str(tmp / "voz.wav"), "-i", str(R / "audio/music/ambiente.wav"), "-filter_complex", fc, "-map", "[out]", "-c:a", "pcm_f32le", str(tmp / "mezcla.wav"))
    # normalización lineal en dos pasadas
    e = subprocess.run(["ffmpeg", "-nostdin", "-i", str(tmp / "mezcla.wav"), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    m = json.loads(e[e.rfind("{"):e.rfind("}") + 1])
    ln = f"loudnorm=I=-16:TP=-1.5:LRA=11:linear=true:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}"
    run("ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", str(tmp / "mezcla.wav"), "-af", f"{ln},aresample={SR}", "-c:a", "pcm_f32le", str(tmp / "final.wav"))
    run("ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", video, "-i", str(tmp / "final.wav"), "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", str(SR), "-ac", "2", "-shortest", "-movflags", "+faststart", salida)
    print(f"✓ {salida} · voz montada en {len(sb)} posiciones · {dur/60:.2f} min")

if __name__ == "__main__":
    main()
