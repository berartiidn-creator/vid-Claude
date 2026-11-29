"""Buat satu file suara per kalimat dari script.md lewat ElevenLabs (with-timestamps).
Kunci API dipasang oleh proxy jaringan; nilai di header hanya placeholder."""
import json, base64, re, sys, urllib.request, pathlib
VOICE = 'ACRfKVNOAnzVitkYerdl'   # Mizan - Deep, Soothing and Calm (Indonesia)
MODEL = 'eleven_multilingual_v2'
SETTINGS = {'stability': 0.6, 'similarity_boost': 0.8, 'style': 0.05, 'use_speaker_boost': True, 'speed': 0.95}
SEED = 7
root = pathlib.Path(__file__).resolve().parent.parent
txt = (root/'script.md').read_text()
block = re.search(r'## 1\. Narasi.*?```\n(.*?)```', txt, re.S).group(1)
lines = [l.strip() for l in block.strip().split('\n') if l.strip()]
out = root/'public/gugup-memuncak-sebelum-bicara/vo'; out.mkdir(parents=True, exist_ok=True)
only = set(int(a) for a in sys.argv[1:])
for i, line in enumerate(lines, 1):
    if only and i not in only: continue
    body = {'text': line, 'model_id': MODEL, 'voice_settings': SETTINGS, 'seed': SEED,
            'previous_text': ' '.join(lines[:i-1]) or None, 'next_text': ' '.join(lines[i:]) or None}
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128',
        data=json.dumps(body).encode(), headers={'xi-api-key': 'proxy-injected', 'Content-Type': 'application/json'})
    d = json.load(urllib.request.urlopen(req, timeout=120))
    (out/f'l{i}.mp3').write_bytes(base64.b64decode(d['audio_base64']))
    (out/f'l{i}.align.json').write_text(json.dumps({'text': line, 'alignment': d.get('alignment')}, ensure_ascii=False))
    print('ok', i, line)
