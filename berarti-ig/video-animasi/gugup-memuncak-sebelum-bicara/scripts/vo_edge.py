"""Suara sementara: Microsoft edge-tts id-ID-ArdiNeural, satu file per kalimat, pengaturan sama.
Menyimpan mp3 dan waktu tiap kata (WordBoundary). Jalankan: python3 scripts/vo_edge.py"""
import asyncio, json, os, re, pathlib, edge_tts
VOICE, RATE, PITCH = 'id-ID-ArdiNeural', '+4%', '-6Hz'
root = pathlib.Path(__file__).resolve().parent.parent
block = re.search(r'## 1\. Narasi.*?```\n(.*?)```', (root/'script.md').read_text(), re.S).group(1)
lines = [l.strip() for l in block.strip().split('\n') if l.strip()]
out = root/'public/gugup-memuncak-sebelum-bicara/vo'; out.mkdir(parents=True, exist_ok=True)
async def one(i, text):
    c = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH, proxy=os.environ.get('HTTPS_PROXY'), boundary='WordBoundary')
    audio, words = bytearray(), []
    async for ch in c.stream():
        if ch['type'] == 'audio': audio += ch['data']
        elif ch['type'] == 'WordBoundary':
            words.append({'w': ch['text'], 'start': ch['offset']/1e7, 'end': (ch['offset']+ch['duration'])/1e7})
    (out/f'l{i}.mp3').write_bytes(audio)
    (out/f'l{i}.words.json').write_text(json.dumps({'text': text, 'words': words}, ensure_ascii=False, indent=1))
    print(i, len(words), text)
async def main():
    for i, t in enumerate(lines, 1): await one(i, t)
asyncio.run(main())
