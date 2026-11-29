#!/bin/bash
# Ambil frame setiap 0,25 detik dari video draft dan susun jadi contact sheet (8 kolom x 4 baris = 8 detik per lembar).
set -e
cd "$(dirname "$0")/.."
IN=${1:-out/draft.mp4}
rm -rf out/kontak && mkdir -p out/kontak
ffmpeg -v error -i "$IN" -vf "fps=4,scale=240:-2,drawtext=text='%{pts\:hms}':x=6:y=6:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6" -start_number 0 out/kontak/f_%04d.png
ffmpeg -v error -pattern_type glob -i 'out/kontak/f_*.png' -vf "tile=8x4:padding=4:color=gray" -start_number 1 out/kontak/sheet_%02d.png
ls out/kontak/sheet_*
