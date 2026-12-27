# Tongkrongan Asik

Tiga game tongkrongan untuk 5-8 orang (minimal 3), satu orang satu HP: **Lelang Nekat**, **Penyusup**, dan **Paling Mungkin**. Bisa dimainkan satu per satu atau berurutan lewat Mode Campur.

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

## Menambah soal

- **Lewat aplikasi:** di room, ketuk **Tulis soal**. Tersimpan di HP pemimpin room.
- **Untuk semua orang:** ubah [`js/soal.js`](js/soal.js), satu baris satu soal. Formatnya dijelaskan di awal berkas.

- **Hero baru Mobile Legends:** tambahkan di [`js/mlbb.js`](js/mlbb.js); kunci jawaban per role dan per huruf ikut berubah.
- **Gambar sendiri:** ikon bawaan digambar khusus untuk aplikasi ini. Untuk memakai gambar yang berhak Anda gunakan, simpan di folder `gambar/` lalu daftarkan di `GAMBAR` pada [`js/gambar.js`](js/gambar.js).

Setelah mengubah soal, jalankan `node test/simulasi.mjs` untuk memeriksa soal ganda dan jumlah kunci.

## Cara kerjanya

HP pemimpin room menjalankan jalannya game (`js/mesin.js`), sedangkan HP lain mengirim pilihan. Jika pemimpin terputus saat bermain, pemain lain otomatis mengambil alih.
Kata rahasia dan tawaran dikunci oleh Rules: pemain lain tidak bisa membacanya. Pemimpin room yang paham teknis tetap bisa melihatnya, karena HP-nya yang membagikan kata.

| Berkas | Isi |
|---|---|
| `js/soal.js` | Bank soal semua paket |
| `js/mlbb.js`, `js/gambar.js` | Data hero dan ikon Mobile Legends |
| `js/mesin.js` | Aturan, skor, dan pergantian fase |
| `js/app.js` | Tampilan dan room |
| `js/backend.js` | Firebase dan mode latihan |
| `js/bot.js` | Bot latihan |
| `vendor/` | Firebase SDK (Apache-2.0), qrcode-generator (MIT) |
| `fonts/` | Lilita One dan Rubik (OFL) |
