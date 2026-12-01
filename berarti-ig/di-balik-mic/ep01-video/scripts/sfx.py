"""SFX tambahan EP01: detak jantung, goresan kapur, tik, hentakan stempel. Tanpa pop dan whip."""
import math, pathlib, wave
import numpy as np
OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'ep01' / 'sfx'
SR = 48000
rng = np.random.default_rng(3)

def write(name, y):
    y = y / (np.max(np.abs(y)) or 1) * 0.89
    d = (np.vstack([y, y]).T * 32767).astype('<i2')
    with wave.open(str(OUT / name), 'wb') as f:
        f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(d.tobytes())

def lowpass(x, fc):
    a = math.exp(-2 * math.pi * fc / SR); y = np.empty_like(x); s = 0.0
    for i, v in enumerate(x): s = (1 - a) * v + a * s; y[i] = s
    return y

def thump(dur, f0, f1, decay):
    t = np.arange(int(SR * dur)) / SR
    f = f1 + (f0 - f1) * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / 0.004) * np.exp(-t * decay)

# detak: lub-dub
lub, dub = thump(0.18, 90, 50, 22), thump(0.16, 80, 55, 26) * 0.7
y = np.zeros(int(SR * 0.6)); y[:len(lub)] += lub; o = int(SR * 0.2); y[o:o + len(dub)] += dub
write('detak.wav', y)
# goresan kapur: noise berbutir, bandpass kasar
n = int(SR * 1.2); x = rng.normal(0, 1, n)
hp = x - lowpass(x, 1800); band = lowpass(hp, 5500)
grain = (rng.random(n) < 0.02).astype(float); grain = lowpass(grain, 60) * 40 + 0.4
env = np.minimum(1, np.arange(n) / (SR * 0.03)) * np.minimum(1, (n - np.arange(n)) / (SR * 0.08))
write('kapur.wav', band * grain * env)
# tik
t = np.arange(int(SR * 0.05)) / SR
write('tik.wav', (np.sin(2 * np.pi * 2400 * t) * 0.6 + rng.normal(0, 0.3, len(t))) * np.exp(-t * 120))
# hentakan stempel: thump rendah + noise pendek
s = thump(0.35, 120, 45, 14); nz = lowpass(rng.normal(0, 1, len(s)), 900) * np.exp(-np.arange(len(s)) / SR * 40) * 0.6
write('stempel.wav', s + nz)
print(sorted(p.name for p in OUT.iterdir()))
