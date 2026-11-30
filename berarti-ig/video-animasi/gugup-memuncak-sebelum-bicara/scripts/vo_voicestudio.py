"""VO per kalimat lewat VoiceStudio lokal (engine VoxCPM2, kloning dari rekaman acuan).

  python3 scripts/vo_voicestudio.py REF.wav "transkrip acuan" [naskah.md] [folder_keluar]

Baca blok '## 1. Narasi' dari naskah (default script-listicle.md), satu file per baris: l1.wav, l2.wav, ...
Butuh backend VoiceStudio jalan di 127.0.0.1:3900. Audio hasil tidak di-commit.
"""
import re, sys, pathlib, subprocess
root = pathlib.Path(__file__).resolve().parent.parent
ref, ref_text = sys.argv[1], sys.argv[2]
naskah = root / (sys.argv[3] if len(sys.argv) > 3 else 'script-listicle.md')
out = root / 'public' / root.name / (sys.argv[4] if len(sys.argv) > 4 else 'vo-v2')
out.mkdir(parents=True, exist_ok=True)
block = re.search(r'## 1\. Narasi.*?```\n(.*?)```', naskah.read_text(), re.S).group(1)
lines = [l.strip() for l in block.splitlines() if l.strip()]
# angka di naskah ditulis sebagai digit untuk layar, tapi diucapkan sebagai kata
UCAP = {'ke-3': 'ketiga', '1999': 'tahun sembilan belas sembilan puluh sembilan', '4': 'empat', '6': 'enam', '1': 'satu', '3': 'tiga', '2': 'dua'}
def ucap(t):
    for a, b in UCAP.items():
        t = re.sub(rf'(?<![\w-]){re.escape(a)}(?![\w-])', b, t)
    return t
for i, text in enumerate(lines, 1):
    f = out / f'l{i}.wav'
    if f.exists(): print('ada', f.name); continue
    r = subprocess.run(['curl', '-s', '-m', '1800', '-X', 'POST', 'http://127.0.0.1:3900/generate',
        '-F', 'engine=voxcpm2', '-F', f'text={ucap(text)}', '-F', 'language=id',
        '-F', f'ref_audio=@{ref}', '-F', f'ref_text={ref_text}', '-F', 'seed=7',
        '-o', str(f), '-w', '%{http_code}'], capture_output=True, text=True)
    print(f.name, r.stdout, text[:50], flush=True)
    if r.stdout != '200': f.unlink(missing_ok=True); sys.exit(1)
