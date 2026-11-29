"""Bikin tekstur prosedural (pengganti sementara gambar Higgsfield, nama file sama)
dan efek suara + musik latar sintetis. Tanpa suara "pop" atau "whip".

  python3 scripts/assets.py

Tulis ke public/<proyek>/tex dan public/<proyek>/sfx.
Kalau nanti gambar Higgsfield sudah ada, cukup timpa file di tex/ dengan nama yang sama.
"""
import math, pathlib, wave
import numpy as np
from PIL import Image, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parent.parent
PROYEK = ROOT.name
TEX = ROOT / 'public' / PROYEK / 'tex'
SFX = ROOT / 'public' / PROYEK / 'sfx'
TEX.mkdir(parents=True, exist_ok=True)
SFX.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)
SR = 48000


# ---------- tekstur ----------
def noise2d(w, h, scale, octaves=5, seed=0, wrap=True):
    r = np.random.default_rng(seed)
    out = np.zeros((h, w))
    amp, tot = 1.0, 0.0
    for o in range(octaves):
        gw, gh = max(2, int(w / scale * 2 ** o)), max(2, int(h / scale * 2 ** o))
        g = r.random((gh, gw))
        if wrap:
            g = np.pad(g, ((0, 1), (0, 1)), mode='wrap')
        img = Image.fromarray((g * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
        out += amp * (np.asarray(img) / 255.0)
        tot += amp
        amp *= 0.5
    return out / tot


def save(arr, name, q=90):
    Image.fromarray(np.clip(arr * 255, 0, 255).astype(np.uint8)).save(TEX / name, quality=q)


def jantung():
    w, h = 2048, 1024
    y, x = np.mgrid[0:h, 0:w] / np.array([h, w])[:, None, None]
    n = noise2d(w, h, 300, 6, 1)
    fib = 0.5 + 0.5 * np.sin((x * 90 + y * 40 + n * 6) * math.pi)       # serat otot miring
    veins = np.zeros((h, w))
    for s in range(14):                                                   # pembuluh halus bercabang
        r = np.random.default_rng(100 + s)
        px, py = r.random() * w, r.random() * h * 0.3
        ang = math.pi / 2 + r.normal(0, 0.4)
        for _ in range(900):
            ang += r.normal(0, 0.06)
            px = (px + math.cos(ang) * 1.4) % w
            py += math.sin(ang) * 1.4
            if not (0 <= py < h): break
            ix, iy = int(px), int(py)
            veins[max(0, iy - 2):iy + 3, max(0, ix - 2):ix + 3] = 1
    veins = np.asarray(Image.fromarray((veins * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2))) / 255.0
    base = np.stack([0.42 + 0.18 * n, 0.07 + 0.05 * n, 0.08 + 0.05 * n], -1)
    base *= (0.82 + 0.18 * fib)[..., None]
    fat = np.clip((noise2d(w, h, 500, 4, 9) - 0.62) * 4, 0, 1)            # sedikit lemak kekuningan
    base = base * (1 - 0.35 * fat[..., None]) + np.array([0.55, 0.42, 0.25]) * 0.35 * fat[..., None]
    base = base * (1 - 0.55 * veins[..., None]) + np.array([0.30, 0.03, 0.06]) * 0.55 * veins[..., None]
    save(base, 'jantung_tekstur.jpg')


def mic_grille():
    w, h = 2048, 1024
    y, x = np.mgrid[0:h, 0:w].astype(float)
    a = np.abs(np.sin((x + y) * math.pi / 9)) ** 6
    b = np.abs(np.sin((x - y) * math.pi / 9)) ** 6
    mesh = np.clip(a + b, 0, 1)
    n = noise2d(w, h, 200, 4, 3)
    v = 0.18 + 0.55 * mesh + 0.12 * n
    save(np.stack([v * 0.95, v * 0.98, v], -1), 'mic_grille.jpg')


def kayu():
    s = 1024
    y, x = np.mgrid[0:s, 0:s] / s
    n = noise2d(s, s, 160, 6, 5)
    plank = (np.floor(x * 6) % 6)
    grain = 0.5 + 0.5 * np.sin((y * 60 + n * 8 + plank * 1.7) * math.pi)
    seam = (np.abs((x * 6) % 1 - 0.0) < 0.006) | (np.abs((x * 6) % 1 - 1.0) < 0.006)
    tone = 0.55 + 0.08 * np.sin(plank * 2.3)
    v = tone * (0.75 + 0.25 * grain) * (0.85 + 0.15 * n)
    v = np.where(seam, v * 0.35, v)
    save(np.stack([v * 0.62, v * 0.42, v * 0.28], -1), 'kayu_panggung.jpg')


def nebula():
    w, h = 4096, 2048
    n1 = noise2d(w, h, 900, 7, 21)
    n2 = noise2d(w, h, 600, 6, 22)
    y = np.linspace(0, 1, h)[:, None]
    band = np.exp(-((y - 0.42) / 0.16) ** 2)                               # pita nebula tipis
    m = np.clip((n1 - 0.45) * 2.2, 0, 1) * band
    m2 = np.clip((n2 - 0.5) * 2.5, 0, 1) * band
    img = np.zeros((h, w, 3)) + np.array([0.008, 0.010, 0.020])
    img += m[..., None] * np.array([0.05, 0.12, 0.20])                    # biru es redup
    img += m2[..., None] * np.array([0.10, 0.04, 0.14])                   # ungu tipis
    save(img, 'nebula.jpg', 92)


# ---------- suara ----------
def write(name, sig):
    sig = np.atleast_2d(sig)
    if sig.shape[0] == 1: sig = np.vstack([sig, sig])
    peak = np.max(np.abs(sig)) or 1
    sig = sig / peak * 0.89
    data = (sig.T * 32767).astype('<i2')
    with wave.open(str(SFX / name), 'wb') as f:
        f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(data.tobytes())


def svf_bandpass(x, fc, q=0.9):
    """state-variable filter, fc bisa berubah per sampel"""
    lp = bp = 0.0
    out = np.empty_like(x)
    damp = 1 / q
    for i in range(len(x)):
        f = 2 * math.sin(math.pi * min(fc[i], SR / 6) / SR)
        hp = x[i] - lp - damp * bp
        bp += f * hp
        lp += f * bp
        out[i] = bp
    return out


def env(n, attack, peak_at=None, release_pow=2.0):
    t = np.linspace(0, 1, n)
    p = peak_at if peak_at is not None else attack
    e = np.where(t < p, (t / p) ** 2, ((1 - t) / (1 - p)) ** release_pow)
    return e


def reverb(sig, secs=1.2, mix=0.25):
    n = int(SR * secs)
    ir = rng.normal(0, 1, n) * np.exp(-np.linspace(0, 6, n))
    wet = np.fft.irfft(np.fft.rfft(sig, len(sig) + n) * np.fft.rfft(ir, len(sig) + n))[:len(sig) + n]
    wet /= np.max(np.abs(wet)) or 1
    dry = np.pad(sig, (0, n))
    dry = dry / (np.max(np.abs(dry)) or 1)
    return (1 - mix) * dry + mix * wet


def whoosh(dur, f0, f1, f2, peak, name, pan=0.3):
    n = int(SR * dur)
    t = np.linspace(0, 1, n)
    fc = np.where(t < peak, f0 + (f1 - f0) * (t / peak) ** 1.5, f1 + (f2 - f1) * ((t - peak) / (1 - peak)))
    x = rng.normal(0, 1, n)
    y = svf_bandpass(x, fc, 1.2) * env(n, peak, peak, 2.5)
    y = reverb(y, 0.6, 0.18)
    m = len(y); p = np.linspace(-pan, pan, m)
    write(name, np.vstack([y * (1 - p) / 2 * 2, y * (1 + p) / 2 * 2]))


def swish(name):
    n = int(SR * 0.42)
    t = np.linspace(0, 1, n)
    fc = 2600 + 2400 * t
    y = svf_bandpass(rng.normal(0, 1, n), fc, 1.6) * env(n, 0.35, 0.35, 2.2) * 0.8
    y = reverb(y, 0.8, 0.3)
    write(name, y)


def boom(name):
    dur = 2.6
    n = int(SR * dur)
    t = np.arange(n) / SR
    f = 38 + 26 * np.exp(-t * 3.5)
    ph = 2 * np.pi * np.cumsum(f) / SR
    a = np.minimum(1, t / 0.03) * np.exp(-t * 1.6)
    sub = np.sin(ph) * a
    rum = svf_bandpass(rng.normal(0, 1, n), np.full(n, 90.0), 0.7) * np.minimum(1, t / 0.05) * np.exp(-t * 2.2) * 0.5
    y = reverb(sub + rum, 1.8, 0.22)
    write(name, y)


def bed(name, dur=23.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    def note(midi): return 440 * 2 ** ((midi - 69) / 12)
    # Am(add9) -> Fmaj7 (ketegangan, babak 3) -> C(add9) (lega, babak 4-5)
    chords = [(0.0, [45, 52, 57, 59, 64]), (9.0, [41, 48, 57, 60, 64]), (12.4, [48, 55, 60, 62, 67])]
    out = np.zeros(n)
    for ci, (t0, notes) in enumerate(chords):
        t1 = chords[ci + 1][0] if ci + 1 < len(chords) else dur
        w = np.clip((t - t0 + 1.2) / 1.2, 0, 1) * np.clip((t1 + 1.2 - t) / 1.2, 0, 1)
        for k, m in enumerate(notes):
            fq = note(m)
            lfo = 1 + 0.002 * np.sin(2 * np.pi * (0.13 + 0.05 * k) * t)
            v = sum(np.sin(2 * np.pi * fq * d * lfo * t + k) for d in (0.997, 1.0, 1.003)) / 3
            v += 0.25 * np.sin(2 * np.pi * fq * 2 * t)                     # sedikit harmoni atas
            amp = (0.9 if m < 50 else 0.45) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.07 * t + k * 1.3))
            out += v * amp * w
    out *= np.clip(t / 1.5, 0, 1) * np.clip((dur - t) / 2.5, 0, 1)
    out = reverb(out, 2.5, 0.35)[:n]
    l = out * (1 + 0.15 * np.sin(2 * np.pi * 0.05 * t)); r = out * (1 - 0.15 * np.sin(2 * np.pi * 0.05 * t))
    write(name, np.vstack([l, r]))


if __name__ == '__main__':
    jantung(); mic_grille(); kayu(); nebula()
    whoosh(0.9, 250, 2200, 400, 0.55, 'whoosh.wav')
    whoosh(0.5, 400, 3200, 700, 0.6, 'whoosh_cepat.wav', 0.5)
    swish('swish.wav')
    boom('boom.wav')
    bed('musik_latar.wav')
    print('tekstur:', sorted(p.name for p in TEX.iterdir()))
    print('sfx:', sorted(p.name for p in SFX.iterdir()))
