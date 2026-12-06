"""Musik latar ceria orisinal untuk EP01 (64 detik), aransemen mengikuti alur VO:
penasaran -> tegang (bukan) -> groove (penjelasan) -> hening (kepala kosong) -> pelan naik -> cerah (kalimat pertama) -> fade.
Marimba, bas lembut, shaker, glockenspiel. Tanpa pop dan whip."""
import json, math, pathlib, wave
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 44100
DUR = 68.0
BPM = 100
BEAT = 60 / BPM
rng = np.random.default_rng(5)
W = json.load(open(ROOT / 'scripts' / 'words.json'))
def w(kata, ke=1):
    hits = [x['s'] for x in W if ''.join(c for c in x['w'].lower() if c.isalnum() or c == '-') == kata]
    return hits[ke - 1]

n = int(SR * DUR)
mix = np.zeros(n)
def note(m): return 440 * 2 ** ((m - 69) / 12)
def add(sig, t0, gain=1.0):
    i0 = int(t0 * SR)
    if i0 >= n: return
    j = min(n, i0 + len(sig)); mix[i0:j] += sig[: j - i0] * gain
def marimba(m, dur=0.5):
    t = np.arange(int(SR * dur)) / SR; f = note(m)
    return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 30)) * np.exp(-t * 7) * np.minimum(1, t / 0.003)
def glock(m, dur=1.0):
    t = np.arange(int(SR * dur)) / SR; f = note(m)
    return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 8)) * np.exp(-t * 3.5) * np.minimum(1, t / 0.002)
def bas(m, dur=0.55):
    t = np.arange(int(SR * dur)) / SR; f = note(m)
    return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t * 4) * np.minimum(1, t / 0.01)
def shaker():
    d = int(SR * 0.05); x = rng.normal(0, 1, d); x = x - np.convolve(x, np.ones(8) / 8, 'same')
    return x * np.exp(-np.arange(d) / d * 6) * 0.25

# progresi per bar (4 ketuk): akor (nada dasar bas, nada marimba)
PROG_CERIA = [(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (43, [55, 59, 62])]   # C Am F G
PROG_TEGANG = [(45, [57, 60, 64]), (41, [56, 60, 65])]                                             # Am Fm
MELODI = [72, 74, 76, 79, 76, 74, 72, 69]

# EP 02: tegang (sidang, blank) -> hening saat kalimat hilang -> tegang -> groove (penjelasan otak) -> pelan (latihan di rumah dan contoh) -> cerah (e-book dan ajakan)
# EP 03: tegang (kamera kepalamu) -> hening sesaat di mic -> groove (riset dan ilusi) -> pelan (maaf membocorkan) -> cerah (pertanyaan)
BAG = [(0.0, 'tegang'), (w('balik') - 0.1, 'hening'), (w('ternyata') - 0.1, 'groove'), (w('jadi', 2) - 0.1, 'pelan'), (w('sekarang') - 0.1, 'cerah'), (66.6, 'akhir')]
T_END = 66.6
def bagian(t):
    nama = BAG[0][1]
    for t0, b in BAG:
        if t >= t0: nama = b
    return nama

beat = 0
t = 0.0
while t < DUR:
    b = bagian(t)
    bar = beat // 4
    pos = beat % 4
    if b == 'hening' or b == 'akhir' and t > T_END + 1.6:
        t += BEAT; beat += 1; continue
    if b == 'tegang':
        root, ch = PROG_TEGANG[bar % 2]
        if pos in (0, 2): add(bas(root - 12), t, 0.9)
        add(marimba(ch[pos % 3] - 12, 0.25), t, 0.55)
    else:
        root, ch = PROG_CERIA[bar % 4]
        add(bas(root - 12), t, 0.85)
        if pos == 2: add(bas(root - 5), t + BEAT * 0.5, 0.45)
        # marimba berpola arpeggio delapanan
        for k in range(2):
            m = ch[(pos * 2 + k) % 3] + (12 if k else 0)
            add(marimba(m, 0.4), t + k * BEAT / 2, 0.5 if b != 'pelan' else 0.35)
        if b in ('groove', 'cerah', 'buka'):
            add(shaker(), t + BEAT / 2, 0.35 if b != 'buka' else 0.25)
        if b in ('groove', 'cerah') and pos in (0, 2):
            add(marimba(MELODI[(bar * 2 + pos // 2) % len(MELODI)], 0.6), t, 0.45)
        if b == 'cerah':
            add(glock(MELODI[(bar * 2 + pos) % len(MELODI)] + 12, 1.0), t, 0.22)
    t += BEAT; beat += 1

# reverb sederhana
ir_n = int(SR * 1.2); ir = rng.normal(0, 1, ir_n) * np.exp(-np.linspace(0, 7, ir_n))
wet = np.fft.irfft(np.fft.rfft(mix, n + ir_n) * np.fft.rfft(ir, n + ir_n))[:n]
y = mix / (np.max(np.abs(mix)) or 1) * 0.8 + wet / (np.max(np.abs(wet)) or 1) * 0.18
tt = np.arange(n) / SR
y *= np.clip(tt / 0.8, 0, 1) * np.clip((DUR - tt) / 2.0, 0, 1)
y = y / np.max(np.abs(y)) * 0.89
d = (np.vstack([y, y]).T * 32767).astype('<i2')
with wave.open(str(ROOT / 'public' / 'ep03' / 'sfx' / 'musik_ep03.wav'), 'wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(d.tobytes())
print('musik_ep03.wav', DUR, 'dtk; bagian:', [(round(a, 2), b) for a, b in BAG])
