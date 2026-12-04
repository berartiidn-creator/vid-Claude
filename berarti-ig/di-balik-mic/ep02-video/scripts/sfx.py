"""SFX tambahan EP01: detak jantung, goresan kapur, tik, hentakan stempel. Tanpa pop dan whip."""
import math, pathlib, wave
import numpy as np
OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'ep02' / 'sfx'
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
# goresan kapur: 4 goresan pendek yang lembut (noise disaring 500 sampai 2200 Hz), tanpa desis tajam
n = int(SR * 1.2); x = rng.normal(0, 1, n)
band = lowpass(x - lowpass(x, 500), 2200)
env = np.zeros(n)
for k, (a0, d) in enumerate([(0.0, 0.18), (0.26, 0.16), (0.5, 0.2), (0.78, 0.17)]):
    i0, i1 = int(a0 * SR), int((a0 + d) * SR); t = np.linspace(0, 1, i1 - i0)
    env[i0:i1] = np.sin(np.pi * t) ** 1.5 * (0.8 + 0.2 * (k % 2))
write('kapur.wav', band * env * 0.5)
# tik
t = np.arange(int(SR * 0.05)) / SR
write('tik.wav', (np.sin(2 * np.pi * 2400 * t) * 0.6 + rng.normal(0, 0.3, len(t))) * np.exp(-t * 120))
# hentakan stempel: thump rendah + noise pendek
s = thump(0.35, 120, 45, 14); nz = lowpass(rng.normal(0, 1, len(s)), 900) * np.exp(-np.arange(len(s)) / SR * 40) * 0.6
write('stempel.wav', s + nz)
print(sorted(p.name for p in OUT.iterdir()))

# ======== tambahan: detail suara (tanpa pop dan whip) ========
def bell(freqs, dur, decay, amps):
    t = np.arange(int(SR * dur)) / SR
    y = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * decay * (1 + i * 0.5)) for i, (f, a) in enumerate(zip(freqs, amps)))
    return y * np.minimum(1, t / 0.004)

# detak jantung yang lebih penuh: lub-dub dengan sub-bass dan resonansi dada
def detak_penuh():
    lub = thump(0.22, 75, 42, 16) + 0.35 * lowpass(rng.normal(0, 1, int(SR * 0.22)), 180) * np.exp(-np.arange(int(SR * 0.22)) / SR * 30)
    dub = thump(0.18, 68, 46, 20) * 0.75
    y = np.zeros(int(SR * 0.7)); y[:len(lub)] += lub; o = int(SR * 0.19); y[o:o + len(dub)] += dub
    return y
write('detak2.wav', detak_penuh())
# ding ide: lonceng lembut
write('ding.wav', bell([1318, 1975, 2637, 3520], 1.6, 3.2, [1, 0.45, 0.25, 0.12]))
# kilau: arpeggio lonceng naik (kartu bercahaya)
n = int(SR * 1.4); y = np.zeros(n)
for i, f in enumerate([1046, 1318, 1568, 2093]):
    b = bell([f, f * 2.01], 1.0, 4.0, [1, 0.3]) * (0.7 - i * 0.08); o = int(SR * 0.09 * i); y[o:o + len(b)] += b[:n - o]
write('kilau.wav', y)
# notifikasi: dua nada lembut
n = int(SR * 0.9); y = np.zeros(n)
for i, f in enumerate([988, 1318]):
    b = bell([f, f * 3], 0.7, 6.0, [1, 0.15]); o = int(SR * 0.13 * i); y[o:o + len(b)] += b[:n - o]
write('notif.wav', y)
# kertas berhamburan: banyak kepakan pendek
n = int(SR * 1.3); y = np.zeros(n)
for i in range(16):
    d = int(SR * (0.04 + rng.random() * 0.06)); o = int(rng.random() * (n - d))
    seg = lowpass(rng.normal(0, 1, d) - lowpass(rng.normal(0, 1, d), 900), 5000) * np.sin(np.linspace(0, np.pi, d)) ** 2
    y[o:o + d] += seg * (0.5 + rng.random() * 0.5)
write('kertas.wav', y)
# halaman kalender berbalik
d = int(SR * 0.12); seg = lowpass(rng.normal(0, 1, d) - lowpass(rng.normal(0, 1, d), 700), 4200) * np.sin(np.linspace(0, np.pi, d)) ** 1.5
write('halaman.wav', seg)
# tepuk tangan lembut
n = int(SR * 1.8); y = np.zeros(n)
for i in range(70):
    d = int(SR * 0.025); o = int(rng.random() * (n - d) * (0.3 + 0.7 * rng.random()))
    y[o:o + d] += lowpass(rng.normal(0, 1, d), 3000) * np.exp(-np.arange(d) / d * 5) * (0.4 + rng.random() * 0.6)
y *= np.minimum(1, np.arange(n) / (SR * 0.2)) * np.minimum(1, (n - np.arange(n)) / (SR * 0.7))
write('tepuk.wav', y)
# dengung telinga saat kepala kosong
t = np.arange(int(SR * 1.8)) / SR
write('dengung.wav', (np.sin(2 * np.pi * 3100 * t) * 0.5 + np.sin(2 * np.pi * 3170 * t) * 0.3) * np.minimum(1, t / 0.4) * np.minimum(1, (1.8 - t) / 0.6))
# suasana kelas: room tone + gumaman jauh
n = int(SR * 68); x = rng.normal(0, 1, n)
tone = lowpass(x, 400) * 0.6
mur = lowpass(rng.normal(0, 1, n), 700) - lowpass(rng.normal(0, 1, n), 200)
modl = lowpass((rng.random(n) < 0.0006).astype(float), 3) * 300
write('ruang.wav', tone + mur * np.clip(modl, 0, 1) * 0.8)
print('sfx tambahan selesai')
