# Prompt gambar: Kapan gugup paling parah

Model: GPT Image 2.5 di Higgsfield, kualitas medium, resolusi 2K, satu batch.
Kalimat gaya visual (dari script.md, dipakai kata per kata):
> Render 3D realistis bergaya foto produk studio, warna alami yang sedikit redup, cahaya tepi biru es lembut dari kiri atas, detail permukaan tajam, tanpa teks, tanpa angka, tanpa logo.

## 1. jantung_tekstur.jpg (16:9, dibungkus ke model jantung)
```
seamless equirectangular texture map of the outer surface of a human heart, full surface unwrapped flat (cylindrical projection). Dark crimson cardiac muscle with fine branching coronary blood vessels, thin glossy membrane, subtle fat streaks in pale yellow, even density across the whole map. Render 3D realistis bergaya foto produk studio, warna alami yang sedikit redup, cahaya tepi biru es lembut dari kiri atas, detail permukaan tajam, tanpa teks, tanpa angka, tanpa logo. flat texture only: no sphere, no stars, no border, no text, no labels. Left and right edges must tile seamlessly
```

## 2. mic_grille.jpg (16:9, dibungkus ke bola kepala mikrofon)
```
seamless equirectangular texture map of a microphone head metal grille, full surface unwrapped flat (cylindrical projection). Fine woven steel mesh in a regular diamond pattern, dark graphite metal with soft brushed highlights, uniform spacing across the whole map. Render 3D realistis bergaya foto produk studio, warna alami yang sedikit redup, cahaya tepi biru es lembut dari kiri atas, detail permukaan tajam, tanpa teks, tanpa angka, tanpa logo. flat texture only: no sphere, no stars, no border, no text, no labels. Left and right edges must tile seamlessly
```

## 3. kayu_panggung.jpg (persegi, menyambung empat sisi)
Aturan tambahan dari rekomendasi: lantai bukan bola, jadi teksturnya harus menyambung di keempat sisi, bukan equirectangular.
```
seamless tileable texture of dark wooden stage floor planks seen straight from above, flat and evenly lit. Long parallel planks of dark walnut wood with subtle grain, thin gaps between planks, light wear, no knots larger than a coin. Render 3D realistis bergaya foto produk studio, warna alami yang sedikit redup, cahaya tepi biru es lembut dari kiri atas, detail permukaan tajam, tanpa teks, tanpa angka, tanpa logo. flat texture only: no perspective, no border, no text, no labels. All four edges must tile seamlessly
```

## 4. siluet_penonton.png (persegi, latar dihapus)
```
one adult person sitting on a simple chair, seen from directly behind at eye level, dark clothing, short hair, calm posture, the whole person and chair fully visible. lots of empty space around it, nothing touching the edges. Render 3D realistis bergaya foto produk studio, warna alami yang sedikit redup, cahaya tepi biru es lembut dari kiri atas, detail permukaan tajam, tanpa teks, tanpa angka, tanpa logo. plain white background, no text, no labels, no numbers, no arrows, no shadows, no frame
```
