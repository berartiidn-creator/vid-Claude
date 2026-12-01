"""VO ekspresif per kalimat lewat VoiceStudio lokal (VoxCPM2, kloning terarah).

Setiap kalimat punya arahan ekspresi sendiri. Tiap kalimat dibuat beberapa versi
(kloning terarah dengan 2 seed, plus kloning biasa), lalu dipilih otomatis:
  1. kata harus cocok dengan naskah (transkrip balik faster-whisper),
  2. nada rata-rata dekat dengan suara acuan,
  3. intonasi paling hidup (variasi nada dalam semitone, bukan datar).
Kalimat lalu disambung per bagian naskah (l1..l6) dengan jeda yang bervariasi.

Jalankan dengan Python milik VoiceStudio (butuh faster_whisper dan librosa):
  /home/user/debpalash/voicestudio/.venv/bin/python scripts/vo_ekspresif.py REF.wav "transkrip acuan" [folder_keluar]
Audio hasil tidak di-commit.
"""
import difflib, json, pathlib, re, subprocess, sys
import numpy as np, librosa, soundfile as sf
from faster_whisper import WhisperModel

root = pathlib.Path(__file__).resolve().parent.parent
REF, REF_TEXT = sys.argv[1], sys.argv[2]
OUT = root / 'public' / root.name / (sys.argv[3] if len(sys.argv) > 3 else 'vo-v2-ekspresif')
TAKES = OUT / 'takes'
TAKES.mkdir(parents=True, exist_ok=True)
SR = 48000

# (bagian, jeda sebelum kalimat dalam detik, teks yang diucapkan, arahan ekspresi)
KALIMAT = [
    (1, 0.0, 'Gugupmu... punya empat titik.', 'intriguing and curious, natural conversational, a small pause before the number'),
    (1, 0.30, 'Titik ketiga paling berat, padahal kamu belum ngomong.', 'a surprising reveal, stress the words paling berat, natural and conversational'),
    (2, 0.0, 'Yang pertama, saat tahu harus presentasi.', 'clear and conversational, setting the scene'),
    (2, 0.28, 'Gugup naik, kepalamu bayangin yang terburuk.', 'empathetic, a little anxious, relatable'),
    (2, 0.45, 'Solusinya, tulis satu pesan inti hari itu.', 'warm, reassuring and confident'),
    (3, 0.0, 'Yang kedua, saat nyiapin materi.', 'clear and conversational'),
    (3, 0.28, 'Gugupnya turun, jadi kamu cuma latihan dalam hati.', 'light, knowing, slightly teasing'),
    (3, 0.45, 'Solusinya, latihan dengan suara keras.', 'warm, confident, encouraging'),
    (4, 0.0, 'Yang ketiga, sesaat sebelum mulai.', 'slower, building tension, serious'),
    (4, 0.32, 'Penelitian tahun seribu sembilan ratus sembilan puluh sembilan, pada mahasiswa berpidato, di sinilah gugup memuncak.', 'informative, then emphatic and slower on the word memuncak'),
    (4, 0.50, 'Ini yang paling jarang disadari.', 'lower voice, serious, slow, emphasizing each word'),
    (4, 0.35, 'Adrenalin naik, jantung berdebar, kamu ngira kamu nggak siap.', 'slightly faster and tense, building up, softer at the end'),
    (4, 0.45, 'Solusinya, tarik napas empat hitungan, buang enam.', 'calm, slow and soothing, like guiding a breath'),
    (5, 0.0, 'Yang keempat, setelah mulai bicara.', 'conversational and lighter'),
    (5, 0.28, 'Gugupnya biasanya turun pelan-pelan.', 'relieved, gentle and warm'),
    (5, 0.30, 'Kalau nggak tahu, kamu buru-buru pengen selesai.', 'slightly playful and knowing'),
    (5, 0.45, 'Solusinya, kuasai kalimat pertamamu.', 'confident and warm'),
    (5, 0.30, 'Begitu keluar, titik terberat lewat.', 'relieved, a satisfying conclusion, gentle smile'),
    (6, 0.0, 'Kamu paling gugup di titik mana?', 'curious, inviting question, friendly'),
    (6, 0.35, 'Komen komunikasi sekarang, aku kirim tes gratisnya lewat DM!', 'friendly, upbeat and energetic call to action, smiling'),
]
VERSI = [('arah', 7), ('arah', 11), ('biasa', 7)]


def norm(t):
    t = t.lower().replace('-', ' ')
    t = re.sub(r'\b1999\b', 'seribu sembilan ratus sembilan puluh sembilan', t)
    for a, b in {'4': 'empat', '6': 'enam', '3': 'tiga', '1': 'satu'}.items():
        t = re.sub(rf'\b{a}\b', b, t)
    return re.sub(r'[^a-z ]', '', re.sub(r'\s+', ' ', t)).strip()


def nada(y, sr):
    f0, _, _ = librosa.pyin(y, fmin=70, fmax=400, sr=sr)
    f0 = f0[~np.isnan(f0)]
    if len(f0) < 10: return 0.0, 0.0
    st = 12 * np.log2(f0 / np.median(f0))
    return float(np.median(f0)), float(np.std(st))


def buat(teks, mode, seed, f):
    if f.exists(): return True
    args = ['curl', '-s', '-m', '1800', '-X', 'POST', 'http://127.0.0.1:3900/generate',
            '-F', 'engine=voxcpm2', '-F', 'language=id', '-F', f'ref_audio=@{REF}', '-F', f'seed={seed}',
            '--form-string', f'text={teks}', '-o', str(f), '-w', '%{http_code}']
    args += ['--form-string', f'instruct={mode[1]}'] if mode[0] == 'arah' else ['--form-string', f'ref_text={REF_TEXT}']
    r = subprocess.run(args, capture_output=True, text=True)
    if r.stdout != '200': f.unlink(missing_ok=True); return False
    return True


asr = WhisperModel('small', device='cpu', compute_type='int8')
y_ref, sr_ref = librosa.load(REF, sr=16000)
f0_ref, _ = nada(y_ref, sr_ref)
print(f'acuan: nada {f0_ref:.0f} Hz', flush=True)

pilihan = []
for i, (bag, jeda, teks, arah) in enumerate(KALIMAT, 1):
    kandidat = []
    for v, (mode, seed) in enumerate(VERSI):
        f = TAKES / f'k{i:02d}_{mode}{seed}.wav'
        if not buat(teks, (mode, arah), seed, f): continue
        y, sr = librosa.load(f, sr=16000)
        segs = list(asr.transcribe(str(f), language='id')[0])
        dengar = ' '.join(s.text for s in segs)
        cocok = difflib.SequenceMatcher(None, norm(teks), norm(dengar)).ratio()
        f0, hidup = nada(y, sr)
        jarak = abs(12 * np.log2(max(f0, 1) / f0_ref))  # semitone dari nada acuan
        skor = 3 * cocok + 0.35 * min(hidup, 4.0) - 0.25 * max(0.0, jarak - 2.0)
        kandidat.append(dict(file=f.name, cocok=round(cocok, 3), nada=round(f0), hidup=round(hidup, 2), skor=round(skor, 3), dengar=dengar.strip()))
    best = max(kandidat, key=lambda k: k['skor'])
    pilihan.append(dict(no=i, bagian=bag, jeda=jeda, teks=teks, arah=arah, pilih=best['file'], kandidat=kandidat))
    print(f'k{i:02d} -> {best["file"]} cocok {best["cocok"]} nada {best["nada"]} hidup {best["hidup"]} | {best["dengar"]}', flush=True)

(OUT / 'pilihan.json').write_text(json.dumps(pilihan, ensure_ascii=False, indent=1))

# sambung per bagian, potong hening di ujung tiap kalimat, beri jeda natural
for bag in sorted({p['bagian'] for p in pilihan}):
    potong = []
    for p in [p for p in pilihan if p['bagian'] == bag]:
        y, _ = librosa.load(TAKES / p['pilih'], sr=SR)
        y, _ = librosa.effects.trim(y, top_db=40)
        if potong: potong.append(np.zeros(int(p['jeda'] * SR)))
        potong.append(np.concatenate([np.zeros(int(0.02 * SR)), y, np.zeros(int(0.06 * SR))]))
    sf.write(OUT / f'l{bag}.wav', np.concatenate(potong), SR)
print('SELESAI', OUT, flush=True)
