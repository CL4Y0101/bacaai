# BacaAI — Asisten Baca Web

Chrome Extension (Manifest V3, vanilla JS/HTML/CSS, tanpa build step) untuk membantu membaca konten web tanpa pindah tab:

1. **Seleksi teks/kode** di halaman web mana pun, lalu **Simpan**, **Salin**, **Jelaskan**, **Ringkas**, atau **Terjemahkan**.
2. **Potret area** lewat ikon toolbar atau `Alt+Shift+S`, lalu pratinjau hasil potret sebelum memilih **Simpan**, **Unduh**, **Jelaskan**, **Ringkas**, **Terjemahkan**, **Ekstrak Teks**, atau pertanyaan custom.
3. **Library lokal** (`Alt+Shift+L`): daftar snippet teks/kode/gambar, pencarian, filter, favorit, edit, hapus, salin, unduh, proses AI pada snippet tersimpan, serta export/import JSON.

Kasus pakai utamanya adalah dokumentasi teknis, artikel, materi belajar, dan pesan error saat ngoding. BacaAI dirancang sebagai asisten baca yang memberi penjelasan, bukan alat untuk mengerjakan ujian atau tugas yang dinilai.

Tidak ada chat permanen, tidak ada sidebar permanen, tidak ada akun, dan tidak ada telemetry. Request AI hanya berjalan saat pengguna menekan tombol proses.

## Instalasi dari ZIP

1. Unduh `bacaai.zip`, lalu ekstrak ke folder permanen. Folder ini jangan dihapus atau dipindah setelah extension dipasang.
2. Buka `chrome://extensions` atau `brave://extensions`.
3. Aktifkan **Developer mode**, klik **Load unpacked**, lalu pilih folder yang langsung berisi `manifest.json`.
4. Pin ikon BacaAI ke toolbar.
5. Buka **Extension options**, pilih provider, isi API key milikmu, lalu simpan.
6. Refresh tab yang sudah terbuka sebelum extension dipasang, karena content script tidak masuk ke tab lama.

Di macOS, tombol **Alt** pada shortcut adalah **Option**.

## Cara pakai

- **Teks/kode**: seleksi teks, klik tombol yang muncul, lalu pilih aksi. Tidak ada request AI otomatis.
- **Potret area**: klik ikon BacaAI di toolbar atau tekan `Alt+Shift+S`, seret area yang ingin dibaca, periksa pratinjaunya, lalu pilih aksi. Tekan **ESC** untuk membatalkan.
- **Tombol gunting melayang**: default mati. Bila kamu menginginkannya, aktifkan di Pengaturan bagian Tampilan.
- **Library**: buka lewat `Alt+Shift+L` atau tautan di halaman Pengaturan. Operasi simpan, cari, edit, salin, dan unduh bekerja offline tanpa API key.

## Provider

Provider yang didukung:

- **Google Gemini**, API key dari Google AI Studio.
- **OpenAI**, API key dari platform.openai.com.
- **Anthropic Claude**, API key dari console.anthropic.com.
- **Custom**, endpoint OpenAI-compatible milikmu sendiri untuk penggunaan lanjutan.

Yang dipakai adalah API key resmi masing-masing provider atau endpoint milikmu sendiri. BacaAI tidak memakai login akun ChatGPT, Claude, atau Gemini, dan tidak memakai API internal tidak resmi.

Catatan:

- Mode potret area membutuhkan model yang mendukung input gambar (vision).
- Tes koneksi teks yang berhasil bukan bukti model bisa membaca gambar. Gunakan **Tes vision** di Pengaturan.
- Tes koneksi memakai API sungguhan dan bisa memakai biaya atau kuota.
- Gemini mengembalikan jawaban sekaligus. OpenAI, Anthropic, dan Custom mendukung streaming bila endpointnya mendukung.

## Privasi dan permission

- Snippet dan gambar tersimpan lokal di IndexedDB origin extension. Tidak ada cloud sync dari BacaAI.
- Teks atau potret gambar hanya dikirim ke provider yang kamu pilih saat kamu menekan tombol proses AI.
- API key disimpan di `chrome.storage.local`. Ini bukan encrypted vault, jadi siapa pun yang memegang browser dan profilnya bisa membacanya.
- Permission `storage` dipakai untuk pengaturan dan preferensi tampilan.
- Permission `activeTab` dan `scripting` dipakai untuk potret area dan injeksi content script saat extension diaktifkan dari toolbar.
- Permission `downloads` dipakai untuk mengunduh potret gambar dan backup JSON.
- Host permission permanen hanya untuk API resmi Anthropic, OpenAI, dan Google. Endpoint Custom meminta izin origin secara terpisah saat kamu menyimpan atau menguji pengaturannya.

## Batasan

- Tidak berjalan di halaman sistem seperti `chrome://`, `brave://`, Chrome Web Store, halaman `file://`, dan PDF viewer bawaan. Ini pembatasan Chrome dan tidak di-bypass.
- Bila tab, scroll, zoom, atau ukuran viewport berubah saat memotret, capture dibatalkan dengan pesan yang jelas.
- Hasil AI bisa keliru. Periksa kembali penjelasan, ringkasan, dan terjemahan sebelum dipakai untuk keputusan penting.

## Pengembangan

```text
manifest.json      Manifest V3
background.js      Service worker: provider, streaming, capture, validasi pesan
content.js         Seleksi teks, potret area, panel popup
options.html/js    Pengaturan provider dan tampilan
library.html/js    Library snippet lokal dan export/import
storage.js         Lapisan IndexedDB
defaults.js        Default nonrahasia bersama
tests/             Regression test Node dengan mock, tanpa API asli
```

Jalankan test:

```bash
node tests/run-tests.js
```

## Lisensi

MIT. Lihat [LICENSE](LICENSE).
