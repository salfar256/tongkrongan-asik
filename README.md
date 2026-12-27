# Tongkrongan Asik

Enam game tongkrongan untuk 5-8 orang (minimal 3), satu orang satu HP: **Paling Mungkin**, **Siapa Aku?**, **Penyusup**, **Sapu Bersih**, **Rebutan Selamat**, dan **Lelang Nekat**. Pilih satu atau beberapa sekaligus untuk dimainkan berurutan.

Aplikasi web tanpa proses build. Latihan lawan bot langsung jalan; main online butuh Firebase (paket gratis Spark cukup).

## 1. Aktifkan GitHub Pages

Repo > **Settings > Pages** > Source: *Deploy from a branch* > Branch: `main`, folder `/ (root)` > **Save**.
Alamatnya: `https://salfar256.github.io/tongkrongan-asik/`

## 2. Aktifkan main online (Firebase)

1. Buka <https://console.firebase.google.com>, buat project baru, misalnya `tongkrongan-asik`.
2. **Authentication > Get started > Sign-in method > Anonymous > Enable.** Pemain tidak perlu membuat akun.
3. **Realtime Database > Create database**, pilih lokasi Singapore, mulai dengan *locked mode*.
4. Di tab **Rules**, ganti semua isinya dengan isi [`database.rules.json`](database.rules.json), lalu **Publish**.
5. **Project settings > Your apps > ikon Web (`</>`)**, daftarkan aplikasi, lalu salin nilai `firebaseConfig` ke [`js/firebase-config.js`](js/firebase-config.js). Pastikan `databaseURL` ikut terisi.
6. **Authentication > Settings > Authorized domains > Add domain**: `salfar256.github.io`.

Nilai `firebaseConfig` memang boleh publik. Yang menjaga data adalah Rules pada langkah 4.

## 3. Paket Mobile Legends (terkunci)

Soal dan gambarnya tidak ada di repo ini. Keduanya disimpan di Realtime Database dan hanya bisa dibuka satu akun pemilik.

1. **Authentication > Sign-in method > Email/Password > Enable.**
2. **Authentication > Users > Add user**, isi email dan password pemilik, lalu salin **User UID**-nya.
3. **Realtime Database > Data**, tambahkan kunci `pemilik` di paling atas dengan nilai UID tadi.
4. Pasang ulang [`database.rules.json`](database.rules.json) di tab **Rules**, lalu **Publish**.
5. Di aplikasi (dari komputer), ketuk **Masuk sebagai pemilik**, lalu pilih folder MLBB dan berkas `soal-mlbb.json`.

Isi folder yang dikenali: `Hero/`, `Item/`, `Spell/`, `Creep/`, dan `map-1....jpg`. Nama berkas = nama yang dipakai di soal.
Paket hanya bisa dipilih di room yang dipimpin pemilik. Pemain lain hanya menerima gambar yang sedang dipakai di ronde itu.

## Menambah soal

- **Lewat aplikasi:** di room, ketuk **Tulis soal**. Tersimpan di HP pemimpin room.
- **Untuk semua orang:** ubah [`js/soal.js`](js/soal.js), satu baris satu soal. Formatnya dijelaskan di awal berkas. Soal Lelang Nekat wajib punya kunci lengkap; soal tanpa kunci diabaikan.


Setelah mengubah soal, jalankan `node test/simulasi.mjs` untuk memeriksa soal ganda dan jumlah kunci.

## Cara kerjanya

HP pemimpin room menjalankan jalannya game (`js/mesin.js`), sedangkan HP lain mengirim pilihan. Jika pemimpin terputus saat bermain, pemain lain otomatis mengambil alih.
Kata rahasia dan tawaran dikunci oleh Rules: pemain lain tidak bisa membacanya. Pemimpin room yang paham teknis tetap bisa melihatnya, karena HP-nya yang membagikan kata.

| Berkas | Isi |
|---|---|
| `js/soal.js` | Bank soal semua paket |
| `js/situasi.js` | Situasi dan peran Rebutan Selamat |
| `js/pemilik.js` | Login pemilik dan unggah paket terkunci |
| `js/mlbb.js`, `js/gambar.js` | Role hero dan ikon cadangan Mobile Legends |
| `js/mesin.js` | Aturan, skor, dan pergantian fase |
| `js/app.js` | Tampilan dan room |
| `js/backend.js` | Firebase dan mode latihan |
| `js/bot.js` | Bot latihan |
| `vendor/` | Firebase SDK (Apache-2.0), qrcode-generator (MIT) |
| `fonts/` | Lilita One dan Rubik (OFL) |
