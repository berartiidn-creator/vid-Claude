"""Penghalus semua SFX setelah sfx.py: potong frekuensi tinggi yang menusuk, serangan diperlembut
(tanpa klik), ekor dipudarkan, dan sedikit gema ruang supaya tidak kering. Jalankan: python3 scripts/sfx.py && python3 scripts/halus.py"""
import pathlib, wave
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'ep01' / 'sfx'
rng = np.random.default_rng(11)
# nama: (frekuensi potong Hz, serangan ms, gema basah 0..1)
ATUR = {
    'swish.wav': (2600, 25, 0.18), 'whoosh.wav': (2800, 30, 0.18), 'whoosh_cepat.wav': (2600, 20, 0.16),
    'kertas.wav': (3200, 15, 0.14), 'halaman.wav': (3200, 8, 0.10), 'kapur.wav': (3000, 25, 0.08),
    'tepuk.wav': (3500, 10, 0.16), 'tik.wav': (2800, 14, 0.12), 'ding.wav': (6000, 14, 0.18),
    'kilau.wav': (7000, 12, 0.20), 'notif.wav': (6000, 8, 0.14), 'stempel.wav': (2500, 9, 0.10),
    'detak2.wav': (1800, 6, 0.0), 'detak.wav': (1800, 6, 0.0), 'boom.wav': (1500, 15, 0.0), 'dengung.wav': (4000, 300, 0.0),
}

def baca(p):
    with wave.open(str(p)) as w:
        ch, sr = w.getnchannels(), w.getframerate()
        x = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2').astype(np.float64) / 32768
    return (x.reshape(-1, ch).mean(1) if ch == 2 else x), sr

def tulis(p, y, sr):
    d = (np.clip(np.vstack([y, y]).T, -1, 1) * 32767).astype('<i2')
    with wave.open(str(p), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes(d.tobytes())

for nama, (fc, serang, basah) in ATUR.items():
    p = ROOT / nama
    if not p.exists():
        continue
    x, sr = baca(p)
    puncak = np.max(np.abs(x)) or 1
    # gema ruang pendek (derau yang meluruh, diredam frekuensi tingginya)
    ekor = int(sr * 0.5) if basah > 0 else 0
    y = np.concatenate([x, np.zeros(ekor)])
    if basah > 0:
        ir = rng.normal(0, 1, int(sr * 0.5)) * np.exp(-np.arange(int(sr * 0.5)) / (sr * 0.12))
        n = len(y) + len(ir)
        wet = np.fft.irfft(np.fft.rfft(y, n) * np.fft.rfft(ir, n), n)[: len(y)]
        y = y + wet / (np.max(np.abs(wet)) or 1) * puncak * basah
    # potong frekuensi tinggi landai (12 dB per oktaf)
    Y = np.fft.rfft(y); f = np.fft.rfftfreq(len(y), 1 / sr)
    y = np.fft.irfft(Y / (1 + (f / fc) ** 2), len(y))
    # serangan lembut dan ekor memudar (kosinus)
    a = max(1, int(sr * serang / 1000))
    y[:a] *= 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, a))
    b = max(1, int(len(y) * 0.3))
    y[-b:] *= 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, b))
    y = y / (np.max(np.abs(y)) or 1) * puncak * 0.9
    tulis(p, y, sr)
print('SFX dihaluskan:', len(ATUR))
