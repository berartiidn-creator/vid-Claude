"""Versi SFX yang lebih lembut untuk EP 02 (tidak menimpa file asli): menulis <nama>_l.wav.
Frekuensi tinggi diredam lebih dalam, serangan diperlambat, ekor memudar panjang, sedikit gema."""
import pathlib, wave
import numpy as np

D = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'ep02' / 'sfx'
rng = np.random.default_rng(3)
# nama: (potong Hz, serangan ms, gema)
ATUR = {
    'swish': (1500, 40, 0.22), 'whoosh': (1500, 60, 0.22), 'whoosh_cepat': (1400, 45, 0.2), 'kertas': (1800, 30, 0.18),
    'kapur': (1600, 40, 0.1), 'tepuk': (1800, 25, 0.2), 'tik': (2000, 12, 0.18), 'ding': (3200, 25, 0.25), 'kilau': (3500, 30, 0.28),
    'notif': (3200, 20, 0.2), 'stempel': (900, 15, 0.12), 'detak2': (700, 10, 0.0), 'dengung': (2500, 300, 0.0), 'boom': (600, 40, 0.0),
}
def baca(p):
    with wave.open(str(p)) as w:
        ch, sr = w.getnchannels(), w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2').astype(np.float64) / 32768
    return (x.reshape(-1, ch).mean(1) if ch == 2 else x), sr
for nama, (fc, serang, basah) in ATUR.items():
    x, sr = baca(D / f'{nama}.wav')
    pk = np.max(np.abs(x)) or 1
    y = np.concatenate([x, np.zeros(int(sr * 0.4))])
    if basah:
        ir = rng.normal(0, 1, int(sr * 0.6)) * np.exp(-np.arange(int(sr * 0.6)) / (sr * 0.15)); n = len(y) + len(ir)
        wet = np.fft.irfft(np.fft.rfft(y, n) * np.fft.rfft(ir, n), n)[: len(y)]; y = y + wet / (np.max(np.abs(wet)) or 1) * pk * basah
    Y = np.fft.rfft(y); f = np.fft.rfftfreq(len(y), 1 / sr); y = np.fft.irfft(Y / (1 + (f / fc) ** 4), len(y))
    a = max(1, int(sr * serang / 1000)); y[:a] *= 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, a))
    b = max(1, int(len(y) * 0.45)); y[-b:] *= (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, b)))
    y = y / (np.max(np.abs(y)) or 1) * pk * 0.85
    d = (np.clip(np.vstack([y, y]).T, -1, 1) * 32767).astype('<i2')
    with wave.open(str(D / f'{nama}_l.wav'), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes(d.tobytes())
print('SFX lembut:', len(ATUR))
