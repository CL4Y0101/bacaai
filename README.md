<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <img src="assets/logo-light.svg" alt="BacaAI" width="320">
  </picture>
</p>

# BacaAI: Asisten Baca Web

**Bahasa Indonesia** | [English](README.en.md)

BacaAI adalah Chrome Extension (Manifest V3, vanilla JS/HTML/CSS, tanpa build step) untuk membantu membaca konten web tanpa pindah tab. Seleksi teks atau potret area halaman, lalu minta BacaAI menjelaskan, meringkas, menerjemahkan, atau mengekstrak teksnya. Snippet yang ingin dibaca lagi bisa disimpan ke library lokal.

Awalnya BacaAI dibuat untuk membaca dokumentasi teknis, artikel, materi belajar, dan pesan error saat ngoding, supaya tidak perlu bolak-balik copy-paste ke chatbot. BacaAI dirancang sebagai asisten baca yang memberi penjelasan, bukan alat untuk mengerjakan ujian atau tugas yang dinilai.

Tidak ada chat permanen, tidak ada sidebar permanen, tidak ada akun, dan tidak ada telemetry. Request AI hanya berjalan saat kamu menekan tombol proses.

## Fitur

- **Seleksi teks/kode**: jelaskan, ringkas, terjemahkan, simpan, atau salin tanpa meninggalkan halaman.
- **Potret area**: ambil bagian halaman sebagai gambar, periksa pratinjaunya, lalu jelaskan, ringkas, terjemahkan, ekstrak teksnya, simpan, atau unduh.
- **Pertanyaan custom**: tanyakan hal spesifik tentang teks atau gambar yang dipilih.
- **Tanya lanjut**: setelah jawaban pertama, lanjutkan percakapan di panel yang sama tanpa seleksi ulang. Konteks snippet/gambar dan jawaban sebelumnya ikut dibawa.
- **Library lokal**: simpan snippet teks, kode, dan gambar. Ada pencarian, filter, favorit, edit, hapus, salin, unduh, proses AI ulang, serta export/import JSON.
- **Bring your own key**: pakai API key resmi milikmu dari Google Gemini, OpenAI, atau Anthropic Claude. Endpoint Custom OpenAI-compatible juga didukung untuk penggunaan lanjutan.
- **Lokal dan privat**: snippet tersimpan di browser. Teks atau gambar hanya dikirim ke provider pilihanmu saat kamu menekan tombol proses AI.

## Tutorial penggunaan

### 1. Instal extension

BacaAI belum tersedia di Chrome Web Store, jadi instalasi saat ini memakai mode developer:

1. Clone repository ini atau unduh ZIP dari GitHub, lalu ekstrak ke folder permanen. Folder ini jangan dihapus atau dipindah setelah extension dipasang.

   ```bash
   git clone https://github.com/CL4Y0101/bacaai.git
   ```

2. Buka `chrome://extensions` di Chrome atau `brave://extensions` di Brave.
3. Aktifkan **Developer mode** di pojok kanan atas.
4. Klik **Load unpacked**, lalu pilih folder yang langsung berisi `manifest.json`.
5. Pin ikon BacaAI ke toolbar lewat ikon puzzle.
6. Refresh tab yang sudah terbuka sebelum extension dipasang, karena content script tidak masuk ke tab lama.

Di macOS, tombol **Alt** pada shortcut adalah **Option**.

### 2. Hubungkan provider AI

1. Klik kanan ikon BacaAI, lalu pilih **Options**. Cara lain: buka `chrome://extensions`, cari BacaAI, lalu klik **Details** dan **Extension options**.
2. Pilih provider. Untuk mulai tanpa biaya, Google Gemini dari Google AI Studio biasanya paling gampang karena ada free tier.
3. Isi API key milikmu. Model bawaan boleh dipakai dulu.
4. Klik **Simpan**.
5. Klik **Tes koneksi (teks)** untuk memastikan key dan model teks bekerja.
6. Bila kamu ingin memakai potret area, klik juga **Tes vision (gambar)**. Tes teks yang berhasil belum membuktikan model bisa membaca gambar.

Tes koneksi memakai API sungguhan, jadi bisa memakai kuota atau biaya provider.

### 3. Jelaskan teks yang diseleksi

1. Buka artikel, dokumentasi, atau halaman lain yang ingin dibaca.
2. Seleksi teks atau kode yang membingungkan.
3. Klik tombol **?** yang muncul di dekat seleksi.
4. Pilih **Jelaskan**, **Ringkas**, atau **Terjemahkan**. Kamu juga bisa menulis pertanyaan sendiri, misalnya "jelaskan dengan contoh sederhana" atau "bagian mana yang paling penting".
5. Baca hasilnya di panel kecil. Hasil bisa disalin bila perlu.
6. Mau nanya lagi? Isi kolom **Tanya lanjut** di bawah jawaban, misalnya "contohnya gimana" atau "bagian itu maksudnya apa", lalu tekan Enter. Kamu tidak perlu seleksi ulang, konteksnya ikut dibawa.

Untuk kode, gunakan mode kode dan isi bahasanya bila BacaAI belum mengenalinya, misalnya `js`, `python`, atau `php`.

### 4. Potret area halaman

Fitur ini berguna untuk diagram, tabel, pesan error, slide, atau bagian halaman yang tidak bisa diseleksi sebagai teks.

1. Klik ikon BacaAI di toolbar atau tekan `Alt+Shift+S`.
2. Seret kotak mengelilingi area yang ingin dibaca.
3. Periksa pratinjau hasil potret. Bila salah area, batalkan dengan **ESC** dan ulangi.
4. Pilih **Jelaskan**, **Ringkas**, **Terjemahkan**, atau **Ekstrak Teks**. Kamu juga bisa menulis pertanyaan custom tentang gambarnya.
5. Pilih **Simpan** bila potretnya ingin masuk library, atau **Unduh** bila ingin menyimpannya sebagai file JPG.

Mode ini membutuhkan model yang mendukung input gambar (vision).

### 5. Simpan dan baca lagi di Library

1. Saat panel seleksi atau pratinjau potret terbuka, beri judul bila perlu, lalu klik **Simpan**.
2. Buka Library dengan `Alt+Shift+L` atau tautan di halaman Pengaturan.
3. Cari snippet berdasarkan kata kunci, filter berdasarkan jenisnya, atau tandai yang penting sebagai favorit.
4. Snippet tersimpan bisa diedit, disalin, diunduh, dihapus, atau diproses lagi dengan AI.
5. Gunakan export JSON untuk backup. Import JSON bisa dipakai untuk memindahkan library ke browser lain.

Operasi simpan, cari, edit, salin, dan unduh bekerja offline tanpa API key. Hanya tombol proses AI yang memakai provider.

### 6. Atur tampilan

Buka Pengaturan bagian **Tampilan** bila kamu ingin mengubah cara BacaAI muncul di halaman:

- **Tombol gunting melayang** default mati. Aktifkan hanya bila kamu memang ingin tombol potret area selalu terlihat di halaman. Tanpa tombol ini, potret area tetap bisa lewat ikon toolbar atau shortcut.
- **Opasitas tombol dan panel** bisa diatur untuk kenyamanan visual.

## Provider yang didukung

- **Google Gemini**, API key dari Google AI Studio.
- **OpenAI**, API key dari platform.openai.com.
- **Anthropic Claude**, API key dari console.anthropic.com.
- **Custom**, endpoint OpenAI-compatible milikmu sendiri untuk penggunaan lanjutan.

Yang dipakai adalah API key resmi masing-masing provider atau endpoint milikmu sendiri. BacaAI tidak memakai login akun ChatGPT, Claude, atau Gemini, dan tidak memakai API internal tidak resmi.

Gemini mengembalikan jawaban sekaligus. OpenAI, Anthropic, dan Custom mendukung streaming bila endpointnya mendukung.

## Privasi dan permission

- Snippet dan gambar tersimpan lokal di IndexedDB origin extension. Tidak ada cloud sync dari BacaAI.
- Teks atau potret gambar hanya dikirim ke provider yang kamu pilih saat kamu menekan tombol proses AI.
- API key disimpan di `chrome.storage.local`. Ini bukan encrypted vault, jadi siapa pun yang memegang browser dan profilnya bisa membacanya. Jangan pasang BacaAI dengan key pribadi di komputer bersama.
- Permission `storage` dipakai untuk pengaturan dan preferensi tampilan.
- Permission `activeTab` dan `scripting` dipakai untuk potret area dan injeksi content script saat extension diaktifkan dari toolbar.
- Permission `downloads` dipakai untuk mengunduh potret gambar dan backup JSON.
- Host permission permanen hanya untuk API resmi Anthropic, OpenAI, dan Google. Endpoint Custom meminta izin origin secara terpisah saat kamu menyimpan atau menguji pengaturannya.

## Troubleshooting

- **Tombol ? tidak muncul setelah seleksi teks**: refresh tab-nya. Tab yang dibuka sebelum extension dipasang belum memiliki content script BacaAI.
- **Izin screenshot belum aktif**: klik ikon BacaAI di toolbar atau pakai `Alt+Shift+S`. Bila masih gagal, buka `chrome://extensions`, klik **Details** pada BacaAI, lalu atur **Site access** ke **On all sites**.
- **Tes koneksi gagal**: periksa API key, nama model, kuota provider, dan koneksi internet. Untuk endpoint Custom, periksa juga base URL dan izin originnya.
- **Potret area gagal diproses**: pastikan model yang dipilih mendukung vision, lalu jalankan **Tes vision (gambar)** di Pengaturan.
- **Extension tidak jalan di halaman tertentu**: halaman sistem seperti `chrome://`, `brave://`, Chrome Web Store, halaman `file://`, dan PDF viewer bawaan memang dibatasi Chrome. BacaAI tidak membypass batasan itu.
- **Capture dibatalkan sendiri**: tab, scroll, zoom, atau ukuran viewport berubah saat memotret. Ulangi potret tanpa menggeser halaman.

## Batasan

- Hasil AI bisa keliru. Periksa kembali penjelasan, ringkasan, dan terjemahan sebelum dipakai untuk keputusan penting.
- BacaAI membaca teks atau area yang kamu pilih. BacaAI tidak membaca seluruh halaman secara otomatis.
- API key dan biaya pemakaian adalah tanggung jawab pengguna.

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

## Kontribusi

BacaAI masih early dan open source dengan lisensi MIT. Feel free untuk fork, oprek, buka issue, atau kirim pull request.

Kontribusi yang paling membantu saat ini:

- Laporan bug dengan langkah reproduksi yang jelas.
- Perbaikan aksesibilitas dan pengalaman pengguna panel popup.
- Dukungan provider atau model baru yang memakai API resmi.
- Perbaikan dokumentasi dan terjemahan.
- Test tambahan untuk capture, streaming, dan library.

Sebelum membuka pull request, jalankan `node tests/run-tests.js` dan jelaskan perubahanmu secara singkat.

## Lisensi

MIT. Lihat [LICENSE](LICENSE).
