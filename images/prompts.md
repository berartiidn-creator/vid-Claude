# Prompt gambar: Voyager 1 dan komunikasi

Proyek: `voyager-komunikasi`
Tujuan simpan: `public/voyager-komunikasi/tex/`
Model: GPT Image 2.5 di Higgsfield, kualitas medium, resolusi 2k, dikirim dalam satu batch.
Hasil diubah ke JPG lebar 2048 piksel.

Endpoint: `POST https://api.higgsfield.ai/marketing-studio/image/flare` (di dokumentasi Higgsfield disebut "GPT Image 2.5 Flare"), body `{"prompt": ..., "quality": "medium", "resolution": "2k", "aspect_ratio": "16:9" atau "1:1", "enhance_prompt": false}`. Biaya dicek dulu lewat `POST /estimate/marketing-studio/image/flare`, yang menjawab dalam USD.

Status: **belum dibuat.** API Higgsfield menolak key yang tersimpan ("Invalid credentials"). Prompt di bawah siap dikirim begitu key diperbaiki.

Kalimat gaya visual (dari `script.md`, dipakai kata per kata):

```
Photorealistic NASA JPL-style deep space imagery, pure black space with faint fine stars, hard sunlight from one side with deep realistic shadows, one ice-blue accent color (#9FE3FF) for all glow and light, high detail, no text, no labels, no numbers, no logos, no watermark.
```

---

## 1. `bumi_permukaan.jpg` (tekstur bola, 16:9)

```
seamless equirectangular texture map of planet Earth daytime surface, full surface unwrapped flat (cylindrical projection), deep navy blue oceans, green and brown continents with realistic terrain relief, white polar ice at the top and bottom edges, no clouds, Photorealistic NASA JPL-style deep space imagery, pure black space with faint fine stars, hard sunlight from one side with deep realistic shadows, one ice-blue accent color (#9FE3FF) for all glow and light, high detail, no text, no labels, no numbers, no logos, no watermark. flat texture only: no sphere, no stars, no border, no text, no labels. Left and right edges must tile seamlessly
```

## 2. `bumi_awan.jpg` (tekstur bola, 16:9)

Model gambar tidak bisa membuat latar transparan dengan andal, jadi awan dibuat putih di atas hitam. Di animasi, kecerahannya dipakai sebagai transparansi (hitam = tembus).

```
seamless equirectangular texture map of Earth's cloud layer, full surface unwrapped flat (cylindrical projection), thin white wispy clouds and swirling weather systems spread unevenly, on a pure black background, Photorealistic NASA JPL-style deep space imagery, pure black space with faint fine stars, hard sunlight from one side with deep realistic shadows, one ice-blue accent color (#9FE3FF) for all glow and light, high detail, no text, no labels, no numbers, no logos, no watermark. flat texture only: no sphere, no stars, no border, no text, no labels. Left and right edges must tile seamlessly
```

## 3. `latar_bintang.jpg` (tekstur bola langit, 16:9)

Penyimpangan dari template: bagian "no stars" dihapus, karena gambar ini memang berisi bintang.

```
seamless equirectangular texture map of the night sky as seen from deep space, full surface unwrapped flat (cylindrical projection), pure black space with many tiny faint fine stars of slightly different brightness, one very thin and dim band of the Milky Way crossing horizontally through the middle, no bright nebulae, Photorealistic NASA JPL-style deep space imagery, pure black space with faint fine stars, hard sunlight from one side with deep realistic shadows, one ice-blue accent color (#9FE3FF) for all glow and light, high detail, no text, no labels, no numbers, no logos, no watermark. flat texture only: no sphere, no border, no text, no labels. Left and right edges must tile seamlessly
```

## 4. `matahari.jpg` (objek biasa, persegi)

Penyimpangan dari template: latarnya **hitam polos**, bukan putih. Matahari itu putih dan bercahaya, jadi di atas latar putih cahayanya tidak bisa dipisahkan saat latar dihapus. Di animasi, gambar ini ditumpuk dengan mode additive (hitam otomatis tembus), jadi tidak perlu hapus latar.

```
the Sun seen from the far edge of the Solar System, a single small brilliant white star point with a soft round glow halo, seen straight on, lots of empty space around it, nothing touching the edges, Photorealistic NASA JPL-style deep space imagery, pure black space with faint fine stars, hard sunlight from one side with deep realistic shadows, one ice-blue accent color (#9FE3FF) for all glow and light, high detail, no text, no labels, no numbers, no logos, no watermark. plain black background, no text, no labels, no numbers, no arrows, no shadows, no frame
```

---

## Riwayat pembuatan

| Gambar | Percobaan | Hasil | Kredit |
|---|---|---|---|
| (belum ada) | | | |
