"""Deteksi jeda (ffmpeg silencedetect) tiap file suara, cek waktu kata, lalu tulis blok WAKTU KATA
di bagian atas src/Video.tsx (di antara penanda AUTO-TIMING). Jalankan ulang setiap kali suara diganti."""
import json, re, subprocess, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
vo = root/'public/gugup-memuncak-sebelum-bicara/vo'
GAP, LEAD, TAIL = 0.4, 0.2, 1.5   # jeda antar kalimat, awal, ekor (detik)
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(f)]).decode())
def speech(f, d):
    err = subprocess.run(['ffmpeg','-hide_banner','-i',str(f),'-af','silencedetect=noise=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
    ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', err)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', err)]
    sil = list(zip(ss, se + [d]*(len(ss)-len(se))))
    segs, t = [], 0.0
    for a, b in sil:
        if a > t + 0.01: segs.append((t, a))
        t = b
    if t < d - 0.01: segs.append((t, d))
    return segs
lines, t, report = [], LEAD, []
for i in range(1, 6):
    f = vo/f'l{i}.mp3'; d = dur(f); segs = speech(f, d)
    words = json.load(open(vo/f'l{i}.words.json'))['words']
    gaps = list(zip([b for a, b in segs[:-1]], [a for a, b in segs[1:]]))
    for w in words:   # kata yang mulai di dalam jeda dipindah ke akhir jeda (penanda edge-tts meleset di koma)
        for g0, g1 in gaps:
            if g0 - 0.05 <= w['start'] < g1: w['start'] = g1
        if w['start'] < segs[0][0]: w['start'] = segs[0][0]
    for a_, b_ in zip(words, words[1:]): a_['end'] = min(a_['end'], b_['start'])
    for w in words:
        for g0, g1 in gaps:
            if g0 < w['end'] <= g1: w['end'] = g0
    trim0, trim1 = max(0.0, segs[0][0] - 0.04), min(d, segs[-1][1] + 0.08)
    for w in words: w['start'] -= trim0; w['end'] -= trim0
    bad = [w['w'] for w in words if not any(a - trim0 - 0.06 <= w['start'] <= b - trim0 for a, b in segs)]
    report.append(f'l{i}: {d:.2f}s, {len(segs)} bagian bersuara, jeda: ' + ', '.join(f'{b:.2f}-{c:.2f}' for (a,b),(c,_) in zip(segs, segs[1:])) + (f'  KATA DI LUAR SUARA: {bad}' if bad else '  semua kata cocok'))
    lines.append({'file': f'l{i}.mp3', 'start': round(t, 3), 'trim': round(trim0, 3), 'dur': round(trim1 - trim0, 3),
                  'words': [{'w': re.sub(r'[^\w-]', '', w['w']).lower(), 'start': round(t + w['start'], 3), 'end': round(t + w['end'], 3)} for w in words]})
    t += (trim1 - trim0) + GAP
total = round(t - GAP + TAIL, 3)
print('\n'.join(report)); print('durasi total', total)
block = '// AUTO-TIMING:START (ditulis scripts/timing.py, jangan diedit manual)\n' + \
        f'export const DURASI_DETIK = {total};\n' + 'export const KALIMAT: Kalimat[] = ' + json.dumps(lines, ensure_ascii=False) + ';\n// AUTO-TIMING:END'
src = root/'src/Video.tsx'
if src.exists():
    s = src.read_text(); s = re.sub(r'// AUTO-TIMING:START.*?// AUTO-TIMING:END', lambda m: block, s, flags=re.S); src.write_text(s)
(root/'scripts/timing.out.ts').write_text(block)
