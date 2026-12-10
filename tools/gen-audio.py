"""Graba con voz neuronal (Kokoro, licencia Apache 2.0) los textos del curso.

Uso (desde la raíz del repositorio, con kokoro-onnx, soundfile y ffmpeg instalados):
  node tools/audio-texts.mjs en > /tmp/en.json
  python tools/gen-audio.py en /tmp/en.json MODELO.onnx VOCES.npz
Genera assets/audio/<idioma>/<hash>.m4a y js/audio/<idioma>.js con la lista de hashes.
El hash (FNV-1a de 32 bits del texto en UTF-8, en base 36) es el mismo que calcula js/audio.js.
"""
import json, os, subprocess, sys, time
import numpy as np
from kokoro_onnx import Kokoro

VOICE = {"en": ("af_heart", "en-us"), "fr": ("ff_siwis", "fr-fr")}

def norm(t): return " ".join(str(t).split())

def fnv(t):
    h = 0x811C9DC5
    for b in norm(t).encode("utf-8"):
        h ^= b; h = (h * 0x01000193) & 0xFFFFFFFF
    n, s = h, ""
    while True:
        n, r = divmod(n, 36); s = "0123456789abcdefghijklmnopqrstuvwxyz"[r] + s
        if not n: return s

def main():
    lang, lst, model, voices = sys.argv[1:5]
    voice, code = VOICE[lang]
    texts = []
    for f in lst.split(","):
        texts += json.load(open(f))
    texts = list(dict.fromkeys(norm(t) for t in texts))
    outdir = os.path.join("assets", "audio", lang); os.makedirs(outdir, exist_ok=True)
    seen = {}
    for t in texts:
        h = fnv(t)
        if h in seen and seen[h] != t: sys.exit("colisión de hash: %r / %r" % (t, seen[h]))
        seen[h] = t
    k = Kokoro(model, voices)
    t0 = time.time(); done = 0
    for h, t in seen.items():
        path = os.path.join(outdir, h + ".m4a")
        if not os.path.exists(path):
            a, sr = k.create(t, voice=voice, speed=1.0, lang=code)
            pad = np.zeros(int(sr * 0.15), dtype=np.float32)
            pcm = (np.clip(np.concatenate([pad, a, pad]), -1, 1) * 32767).astype("<i2").tobytes()
            subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "-",
                            "-c:a", "aac", "-b:a", "32k", "-movflags", "+faststart", path], input=pcm, check=True)
        done += 1
        if done % 100 == 0: print(done, "/", len(seen), round(time.time() - t0), "s", flush=True)
    os.makedirs(os.path.join("js", "audio"), exist_ok=True)
    keep = set(seen)
    for f in os.listdir(outdir):
        if f.endswith(".m4a") and f[:-4] not in keep: os.remove(os.path.join(outdir, f))
    with open(os.path.join("js", "audio", lang + ".js"), "w") as fh:
        fh.write("// Generado por tools/gen-audio.py: textos con audio grabado (voz Kokoro %s).\n" % voice)
        fh.write("export const VOICE = %s;\nexport const HASHES = %s.split(\" \");\n" % (json.dumps(voice), json.dumps(" ".join(sorted(keep)))))
    print("listo", len(seen), "audios en", outdir, round(time.time() - t0), "s")

main()
