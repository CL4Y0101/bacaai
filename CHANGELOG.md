# Changelog BacaAI

## v0.1.1 - 2026-12-17

Follow-up tanya lanjut di panel: setelah jawaban pertama selesai, muncul input "Tanya lanjut" di panel teks dan gambar. Pertanyaan lanjutan membawa konteks snippet/gambar dan jawaban sebelumnya, thread percakapan tampil di panel, dan konteks dibatasi (turn pertama plus turn terakhir) agar request tidak membengkak. Berlaku untuk semua provider (OpenAI/Custom/Anthropic streaming, Gemini non-streaming).

## v0.1.0 — 2026-12-17

Rilis publik pertama BacaAI sebagai asisten baca web.

- Seleksi teks/kode untuk dijelaskan, diringkas, diterjemahkan, disimpan, atau disalin.
- Potret area lewat ikon toolbar atau shortcut, dengan pratinjau sebelum diproses.
- Library snippet lokal dengan pencarian, filter, favorit, edit, export, dan import JSON.
- Provider resmi Google Gemini, OpenAI, dan Anthropic Claude, serta endpoint Custom OpenAI-compatible untuk penggunaan lanjutan.
- Tombol gunting melayang bersifat opt-in dan default mati.
