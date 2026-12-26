# Muslim v1.0.0
**Sahabat Ibadah, Setiap Hari** · 26 Desember 2026

Aplikasi web statis berbahasa Indonesia. Tanpa akun, iklan, backend, API wajib, atau biaya layanan aplikasi. Target: https://ghalihhh.github.io/muslim/

## Modul
- **Bekal Mimbar** — 52 khutbah dan 52 kisah sirah, dipertahankan persis dari Khutbah-Jumat.html versi 7 yang tersimpan. Pencarian, kategori, favorit, posisi baca, penanda penyampaian, ukuran huruf, mode gelap, pengaturan Latin/arti dan cetak.
- **Al-Qur’an** — 114 surah, 6.236 ayat, teks Utsmani dan terjemahan Indonesia, pencarian surah, nomor ayat, ukuran huruf, dan penanda baca. Data lokal tidak berubah dari versi pengembangan.
- **Salat** — pilihan kota Indonesia, Taiwan dan beberapa kota lain, koordinat manual, geolokasi opsional, pilihan zona waktu, metode perhitungan, Asar standar/Hanafi, tanggal, hitung mundur dan estimasi sepertiga malam terakhir. Taipei merupakan lokasi contoh awal; ubah lokasi sebelum menggunakan.
- **Kiblat** — sudut dari utara sejati dan diagram statis; bukan kompas sensor.
- **Dzikir** — pilihan enam bacaan masing-masing sesi pagi/petang, penghitung dan penyimpanan per tanggal.
- **Doa** — 12 pilihan, dua doa hadis dengan Arab, Latin, dan arti; 10 pilihan ayat Al-Qur’an dengan Arab dan terjemahan.
- **Tasbih** — lima pilihan bacaan, penghitung terpisah, target 33/34/100 atau bebas, kurangi/reset, penyimpanan lokal.
- **Kalender** — tampilan Gregorian/Hijriah sipil per bulan dan tautan ke jadwal salat tanggal pilihan.
- **PWA** — cache lokal aplikasi dan ikon pemasangan; sumber eksternal hanya dibuka jika pengguna mengeklik tautan.

## Publikasi melalui GitHub Pages

1. Ekstrak ZIP. Isi root ZIP harus menjadi root repositori, bukan subfolder tambahan.
2. Buka https://github.com/ghalihhh/muslim atau buat repositori bernama `muslim` jika belum ada. Periksa terlebih dahulu jika repositori sudah berisi file yang harus dipertahankan.
3. Unggah semua file termasuk folder `icons/` dan `.nojekyll` ke branch `main`. Commit changes. Folder `tests/` opsional untuk situs, tetapi sebaiknya dipertahankan untuk pengembangan.
4. Pada **Settings → Pages**, pilih sumber **Deploy from a branch**, branch **main**, folder **/(root)**, simpan.
5. Setelah deployment selesai, buka https://ghalihhh.github.io/muslim/ melalui HTTPS. Periksa status instalasi/cache di **Tentang & instalasi**.
6. Uji ulang di perangkat nyata: Android Chrome, iOS Safari, desktop; setelah kunjungan pertama berhasil, matikan koneksi dan buka ulang. Pada iOS gunakan Bagikan → Tambah ke Layar Utama.

Alternatif Git dari folder hasil ekstrak (gunakan hanya untuk repo baru; jangan menimpa repo lama tanpa review):

```bash
git init -b main
git add .
git commit -m "Release Muslim v1.0.0"
git remote add origin https://github.com/ghalihhh/muslim.git
git push -u origin main
```

## Uji lokal

Jalankan dari root paket:

```bash
python3 -m http.server 8080
```

Buka http://localhost:8080. Membuka index.html langsung dapat menampilkan konten, tetapi service worker membutuhkan HTTPS atau localhost.

Validasi tanpa browser, Node.js 18+:
```bash
node tests/validate.cjs
```

Smoke test browser (opsional; memerlukan Playwright dan Chromium):
```bash
npm install --no-save playwright
npx playwright install chromium
node tests/smoke.cjs
```
Untuk Chromium yang sudah ada, set CHROMIUM_PATH ke executable sebelum menjalankan smoke test. Jangan commit node_modules. Script smoke menyediakan server lokal dengan subpath /muslim/ dan menulis tangkapan layar ke /tmp.

**Status saat pengemasan:** validasi data, sintaks, perhitungan salat/kiblat, kalender dengan DOM simulasi, manifest dan service worker dengan cache simulasi lulus (lihat tests/TEST-RESULTS.txt). Browser end-to-end belum dapat dijalankan karena executable Chromium tidak tersedia dan preview browser terpisah tidak dapat mengakses server lokal. UI, GPS nyata, instalasi perangkat, cetak, dan reload offline browser nyata perlu verifikasi. Paket belum dipublikasikan.

## Lisensi dan sumber

- Al-Qur’an: Quran JSON 3.1.2 oleh Risan Bagja Pradana, https://github.com/risan/quran-json — CC BY-SA 4.0, sumber terjemahan Indonesia pada paket: QuranEnc / Kementerian Agama RI. Data teks dan terjemahan tidak diubah; atribusi dan lisensi disertakan di index.html.
- Font Amiri Quran: SIL Open Font License 1.1, lisensi utuh di index.html.
- Adhan JS 4.4.3: MIT, copyright Batoul Apps; lisensi utuh di index.html. https://github.com/batoulapps/adhan-js
- Hadis dan ayat: tautan sumber pada setiap naskah/bacaan. Doa pagi/petang dan tidur/bangun antara lain HR Abu Dawud 5068 dan Bukhari 6324.
- Materi khutbah dari versi sebelumnya milik proyek; periksa hak publikasi dan validasi keagamaan sebelum publikasi luas. Tidak ada audit isi keagamaan menyeluruh pada rilis ini.

## Catatan penggunaan dan privasi

Jadwal dan Hijriah adalah estimasi, bukan penetapan resmi. Sesuaikan lokasi dan metode dengan pedoman otoritas/masjid. Data pilihan, favorit, penanda dan hitungan tinggal di localStorage; tidak ada akun, analitik atau sinkronisasi. Hapus data situs pada browser untuk menghapus semuanya. Lokasi disimpan hanya apabila opsi mengingat lokasi dicentang. Tautan luar tunduk pada kebijakan masing-masing situs. Browser dapat menghapus cache saat penyimpanan terbatas. Konten internal tersedia offline setelah cache berhasil, sumber eksternal membutuhkan internet.

## Pemeliharaan

index.html memuat seluruh naskah, CSS dan data Al-Qur’an secara lokal. app.js memuat integrasi kalender dan instalasi. sw.js mendefinisikan daftar aset cache. Untuk rilis baru, naikkan versi di footer, manifest bila perlu, nama cache pada sw.js, dan CHANGELOG; pastikan cache baru berhasil dibuat sebelum cache lama diganti. Ulangi validasi konten dan smoke test.
