# Muslim v1.7.0 — Prayer Learning & Arabic–Latin
**Sahabat Ibadah, Setiap Hari** · 26 Desember 2026

Aplikasi web statis berbahasa Indonesia. Tanpa akun, iklan, backend, API wajib, atau biaya layanan aplikasi. Target: https://ghalihhh.github.io/muslim/

## Pembaruan v1.7.0 — kandidat, belum dipublikasikan

Basis: paket v1.6.0. Seluruh fitur, data lama, rekaman adzan dan kompas tetap tersedia.

- Panduan salat fardu: Subuh (2 rakaat), Zuhur/Asar/Isya (4), Magrib (3). Mode langkah dan lihat semua, posisi rakaat, persiapan bersuci, niat dalam hati, bacaan pembuka, Al-Fatihah pada setiap rakaat, contoh surah Al-Ikhlas, rukuk, iktidal, dua sujud, duduk antara dua sujud, tasyahud awal/akhir, salawat dan salam. Bacaan Arab, Latin, makna dan rujukan hadis; toggle Latin dan arti terpisah. Contoh satu rangkaian umum, bukan fatwa atau daftar semua varian mazhab. Qunut Subuh disebut sebagai varian; lafal qunut belum disertakan.
- Seluruh 114 surah dan 6.236 ayat mendapat Latin Indonesia dari Quran JSON id-skb; dipasangkan berdasarkan ID surah/ayat dengan teks lama (data terpisah, teks Arab dan terjemahan tidak diubah). Sumber menghasilkan transliterasi mesin berdasarkan teks Kemenag dan belum ditelaah ahli. Tidak diklaim sebagai transliterasi resmi Kemenag atau pengganti tajwid. Telaah dengan guru dan LPMQ sebelum rilis publik dianjurkan.
- Latin juga ditampilkan pada ayat dalam dzikir, doa berbasis ayat, ayat tersimpan dan hasil pencarian. Tambahan pencarian Latin; sakelar Latin terpisah dari arti pada reader. Preferensi baru ib8-latin disimpan lokal dan tercakup dalam hapus data Muslim. Doa dan tasbih non-Quran sudah memiliki Latin, 1.158 blok utama Arab khutbah memiliki Latin; Asmaul Husna sudah bernama Latin dan 20 hadis kini memiliki Latin pendamping.
- 28 aset ter-cache, termasuk data Latin dan panduan. Data Quran dan Latin dimuat ketika diperlukan, bukan saat beranda pertama dibuka.
- Rujukan, batasan dan audit: tests/SOURCES-v170.md dan tests/AUDIT-v170.md.

## Riwayat pembaruan v1.6.0

Basis: paket v1.5.0 yang dilaporkan berfungsi oleh pemilik aplikasi. Seluruh modul, data dan kunci penyimpanan lama dipertahankan.

- Kiblat kompas bergerak: izin sensor diminta saat tombol ditekan, khususnya Safari iPhone/iPad. Mengutamakan webkitCompassHeading, termasuk 0°; alternatif hanya orientasi absolut. Menolak sensor relatif, akurasi iOS buruk, posisi miring atau layar lanskap. Diagram tetap tetap tersedia.
- Atur lokasi aktual atau pilih kota. Di iPhone/iPad buka melalui HTTPS, tekan Kiblat → Aktifkan kompas → Izinkan. Gunakan posisi potret, ponsel mendatar, jauh dari magnet/logam. Panah emas menunjukkan perkiraan kiblat relatif terhadap perangkat. Arah sensor dapat berupa utara magnetik; jangan menganggap presisi survei atau koreksi deklinasi magnetik. Periksa dengan kompas utara sejati dan arah saf masjid.
- Adzan: tombol beranda, dua rekaman MP3 lokal (reguler menggunakan rekaman Zuhur; Subuh menggunakan rekaman Fajr), kontrol pemutar dan berhenti. Internet tidak diperlukan setelah seluruh cache selesai. Metadata dan dekode audio diperiksa, namun pelafalan belum ditelaah oleh penelaah agama; sumber dan status hak dicatat di audio/SOURCES.md.
- Pengingat adzan opt-in setiap sesi, diuji melalui tombol aktivasi. Hanya selama halaman aktif, mengikuti lokasi/metode aktual yang dipilih dan lima waktu salat (bukan Terbit). Tidak mengejar jadwal yang terlewat, tidak menyela murottal yang sedang berbunyi. Browser dapat tetap menolak autoplay; bukan alarm latar belakang, layar terkunci, atau saat aplikasi ditutup. Tekan Hentikan untuk menghentikan uji audio tanpa mematikan pengingat; tekan Nonaktifkan pengingat untuk mematikan jadwal.
- Cache rilis 1.6.0 dengan 25 aset, MP3 lengkap serta respons HTTP Range dari cache (206/416) untuk browser yang meminta sebagian file, terutama Safari. Status kesiapan cache diperbarui; pengambilan sensor tetap lokal, tidak disimpan atau dikirim ke server.
- Setelah unggah, di Tentang & instalasi pilih pembaruan bila tersedia. Muat ulang setelah seluruh cache siap. Uji adzan manual, pengingat dan izin kompas pada perangkat nyata.

## Riwayat pembaruan v1.5.0

Basis: paket kandidat v1.4.0; tidak mengasumsikan versi sebelumnya telah dipublikasikan. Konten dan seluruh modul lama dipertahankan.

- Kalender Masehi/Hijriah dengan 11 jenis penanda (13 tanggal per tahun Hijriah, karena Tasyrik berlangsung tiga hari): Tahun Baru Hijriah, Asyura, Maulid Nabi, Isra Mikraj, Nisfu Syakban, awal Ramadan, Nuzulul Quran, Idulfitri, Arafah, Iduladha dan Tasyrik. Penanda berbeda dari kegiatan pribadi; tersedia daftar bulanan dan ringkasan per tanggal.
- Perkiraan menggunakan Intl islamic-civil pada tanggal lokal perangkat, bukan kalender resmi, libur nasional, atau konversi berbasis pengamatan hilal. Bila perangkat tidak mendukung kalender sipil Hijriah, penanda dinonaktifkan tanpa menebak. Tanggal historis peringatan tidak diklaim sebagai tanggal pasti. Awal Ramadan, Syawal dan Zulhijah ikuti hasil penetapan otoritas setempat. Tautan rujukan resmi disediakan; data resmi tidak diunduh atau di-cache.
- Lompat langsung ke tanggal Masehi 1901–2099; batas navigasi, kalender kabisat dan integrasi jadwal salat/agenda ibadah tetap tersedia. Ringkasan beranda menunjukkan perkiraan hari penting berikutnya dan kegiatan pribadi hari ini atau berikutnya.
- Kegiatan pribadi satu kali (maksimal 100): nama, tanggal, jam opsional, kategori, catatan opsional; tambah/ubah/hapus; kalender dan daftar bulanan. Catatan tersimpan lokal, tanpa auto-notifikasi atau sinkronisasi.
- Ekspor seluruh kegiatan pribadi sebagai satu berkas iCalendar (.ics) yang dibuat di browser. Kegiatan tanpa jam adalah sepanjang hari; kegiatan berjam menggunakan waktu floating (jam lokal pada aplikasi penerima), tanpa durasi/alarm. Tidak mengimpor, membagikan atau mengirim data secara otomatis. Setelah ekspor, impor manual ke kalender perangkat; penghapusan lokal tidak menghapus salinan ekspor/import.
- 21 aset masuk precache. Perubahan kunci penyimpanan hanya menambah muslim-events-v1; kontrol hapus seluruh data mencakup kegiatan. Uji kalender dan format ekspor pada Asia/Jakarta, Asia/Taipei, America/Los_Angeles, dan UTC lulus. Uji impor di aplikasi kalender eksternal belum dilakukan.
- Rujukan kalender dan batasan metode tersedia di tests/SOURCES-v150.md.

## Riwayat pembaruan v1.4.0

Basis: paket kandidat v1.3.0; tidak mengasumsikan versi sebelumnya telah dipublikasikan. Seluruh 52 khutbah dan sirah, data Al-Qur’an, serta fitur lama dipertahankan.

- Pustaka Islam pada beranda: 99 Asmaul Husna dalam urutan daftar yang lazim digunakan untuk belajar, nama Arab tanpa harakat, Latin sederhana dan padanan makna ringkas. Daftar bukan klaim satu-satunya enumerasi sahih, dan makna bukan tafsir lengkap.
- 20 hadis pilihan dari Shahih al-Bukhari dan Shahih Muslim, enam kategori: iman dan ibadah, ilmu, akhlak, kehidupan, keluarga, sosial. Setiap kartu berisi petikan matan Arab, ringkasan makna yang disusun untuk aplikasi, nomor riwayat dan tautan ke sumber lengkap. Bukan terjemahan lengkap, sanad atau fatwa.
- Pencarian nama, Arab, arti, judul, tema, nomor; filter tema hadis; tampilkan 24 kartu per tahap untuk daftar nama. Koleksi tersimpan terpisah dari penanda Al-Qur’an dan tercakup dalam hapus data Muslim.
- Data lokal tanpa akun, analitik, permintaan API, atau sinkronisasi. Rujukan luar membutuhkan internet. 19 aset masuk precache; modul Pustaka tersedia setelah cache selesai.
- Sumber konten, batasan dan rujukan semua hadis dijelaskan di tests/CONTENT-SOURCES-v140.md. Pemeriksaan isi terhadap sumber telah dilakukan untuk petikan yang ditampilkan; telaah ulama/editor tetap dianjurkan sebelum publikasi.

## Riwayat pembaruan v1.3.0

Basis: paket kandidat v1.2.0 sebelumnya; tidak mengasumsikan v1.2.0 atau v1.1.0 sudah dipublikasikan. Konten dan fitur terdahulu dipertahankan.

- Beranda menampilkan agenda ibadah pribadi dan jumlah aktivitas yang ditandai. Empat contoh aktivitas dapat diubah/dihapus; tambahkan aktivitas sendiri hingga total 12.
- Pilih tanggal hari ini atau 30 hari sebelumnya; buka agenda dari kalender. Catatan terpisah untuk setiap tanggal, dan dapat ditandai atau dibatalkan. Perubahan daftar aktivitas berlaku untuk seluruh tanggal. Menghapus aktivitas menghapus catatan terkait. Data lama dibersihkan saat perubahan selanjutnya disimpan. Agenda bukan penilaian ibadah.
- Pilih jam perangkat dan pengingat opsional per aktivitas. Pengingat visual muncul di beranda saat aplikasi aktif apabila jam telah tiba dan aktivitas belum ditandai. Tombol Abaikan hari ini tidak menandai aktivitas selesai. Pengingat tidak berbunyi, tidak memerlukan izin notifikasi, tidak berjalan saat aplikasi ditutup atau perangkat terkunci, dan tidak mengikuti zona waktu pilihan pada jadwal salat.
- Semua catatan agenda disimpan lokal tanpa akun, sinkronisasi atau pengiriman ke server. Penghapusan seluruh data Muslim mencakup agenda; preferensi lama tidak diubah.
- Dua aset tambahan agenda-v130.js/css masuk precache 16 aset. Uji simulasi mencakup perubahan tanggal, daftar, pengingat, penghapusan, kegagalan penyimpanan dan pembaruan cache dari v1.2.0.

## Riwayat pembaruan v1.2.0

Basis: paket v1.1.0 dari snapshot GitHub yang dicatat di bawah. Tidak ada perubahan naskah khutbah, sirah, atau data ayat. Versi ini tidak mengasumsikan v1.1.0 telah dipublikasikan.

- Murottal per ayat: pilih Mishary Rashid Alafasy atau Abu Bakr Ash-Shatri, putar satu ayat, ulang ayat, atau lanjut hingga akhir surah. Pemutaran dipicu pengguna dan mengikuti ayat aktif. Streaming langsung dari EveryAyah; tidak ada berkas rekaman dalam paket, unduhan aplikasi, atau cache audio oleh service worker. Ketersediaan URL/rekaman di perangkat perlu diuji sebelum publikasi.
- Koleksi hingga 300 ayat tersimpan, berbeda dari penanda terakhir membaca. Buka Tersimpan, lompat ke ayat, atau hapus. Penyimpanan lokal, termasuk dalam kontrol hapus data.
- 22 pilihan doa (12 sebelumnya ditambah 10 pilihan ayat lengkap yang memuat doa), pencarian judul, rujukan surah/ayat. Tidak menambahkan transliterasi yang belum diverifikasi.
- Pencarian referensi mendukung format QS 2:255.
- Kebijakan privasi dan ketentuan penggunaan terpisah, tersedia offline; penjelasan permintaan eksternal untuk audio.
- Precache 14 aset, migrasi dari v1.0.0 dan pembaruan dari v1.1.0 mempertahankan kunci penyimpanan terdahulu.

## Riwayat pembaruan v1.1.0

Basis: snapshot ZIP repositori ghalihhh/muslim branch main, commit `20e735441b00c43c3d9fc8a15c4703394c250f6a` (diunduh dari GitHub; situs publik v1.0.0 diaudit 26 Desember 2026).

- Beranda ringkas dengan tanggal, estimasi salat berikutnya, enam waktu salat, lokasi contoh/terpilih, akses cepat dan kartu lanjut membaca.
- Navigasi bawah Beranda, Qur’an, Salat, Khutbah, Setelan; Bekal Mimbar menjadi halaman katalog tersendiri. Deep link #tema1...#tema52 dipertahankan.
- Fokus mimbar menyederhanakan toolbar; semua naskah, sirah, pengaturan baca dan cetak tetap tersedia.
- Pencarian khutbah mendukung beberapa kata; Al-Qur’an mendukung nama surah, nomor dan referensi seperti 2:255 serta teks/terjemahan. Maksimal 75 hasil teks ditampilkan, jumlah total tetap diinformasikan.
- Data Quran dipindah secara identik ke quran-v110.js, dimuat saat diperlukan dan masuk precache PWA. HTML awal turun dari 3.57 MB menjadi sekitar 0.93 MB (sekitar 74% lebih kecil); jumlah total aset offline tidak turun sebesar itu. Tasbih tidak perlu memuat data Quran.
- Pengaturan terpusat, penghapusan lokasi/data aplikasi dengan konfirmasi kedua. Kunci penyimpanan versi lama tetap dipakai; data situs lain tidak dihapus.
- Pembaruan PWA ber-cache versi, pemeriksaan rilis, dan tombol pembaruan. Migrasi pertama dari v1.0.0 mengaktifkan worker baru setelah precache berhasil, tanpa memaksa tab lama reload. Refresh sekali setelah deployment bila masih melihat versi lama.

## Modul
- **Bekal Mimbar** — 52 khutbah dan 52 kisah sirah, dipertahankan persis dari Khutbah-Jumat.html versi 7 yang tersimpan. Pencarian, kategori, favorit, posisi baca, penanda penyampaian, ukuran huruf, mode gelap, pengaturan Latin/arti dan cetak.
- **Al-Qur’an** — 114 surah, 6.236 ayat, teks Utsmani dan terjemahan Indonesia, pencarian surah, nomor ayat, ukuran huruf, dan penanda baca. Data lokal tidak berubah dari versi pengembangan.
- **Salat** — pilihan kota Indonesia, Taiwan dan beberapa kota lain, koordinat manual, geolokasi opsional, pilihan zona waktu, metode perhitungan, Asar standar/Hanafi, tanggal, hitung mundur dan estimasi sepertiga malam terakhir. Taipei merupakan lokasi contoh awal; ubah lokasi sebelum menggunakan.
- **Kiblat** — sudut dari utara sejati dan diagram statis; bukan kompas sensor.
- **Dzikir** — pilihan enam bacaan masing-masing sesi pagi/petang, penghitung dan penyimpanan per tanggal.
- **Doa** — 22 pilihan, dua doa hadis dengan Arab, Latin, dan arti; 20 pilihan ayat Al-Qur’an dengan Arab dan terjemahan.
- **Tasbih** — lima pilihan bacaan, penghitung terpisah, target 33/34/100 atau bebas, kurangi/reset, penyimpanan lokal.
- **Kalender** — tampilan Gregorian/Hijriah sipil per bulan dan tautan ke jadwal salat tanggal pilihan.
- **PWA** — cache lokal aplikasi, audio adzan dan ikon pemasangan; sumber eksternal hanya dibuka jika pengguna mengeklik tautan atau memilih memutar murottal.

## Publikasi melalui GitHub Pages

1. Ekstrak ZIP. Isi root ZIP harus menjadi root repositori, bukan subfolder tambahan.
2. Buka https://github.com/ghalihhh/muslim atau buat repositori bernama `muslim` jika belum ada. Periksa terlebih dahulu jika repositori sudah berisi file yang harus dipertahankan.
3. **Untuk menguji tanpa publikasi, jalankan lokal terlebih dahulu.** Jika mengganti situs publik, commit ke main akan memicu deployment; lakukan hanya setelah paket disetujui. Unggah semua file termasuk folder `icons/`, `audio/` dan `.nojekyll` ke branch `main`. Commit changes. Folder `tests/` opsional untuk situs, tetapi sebaiknya dipertahankan untuk pengembangan.
4. Jika GitHub Pages sudah aktif, jangan mengubah konfigurasi yang berfungsi. Pada repositori baru, pada **Settings → Pages**, pilih sumber **Deploy from a branch**, branch **main**, folder **/(root)**, simpan.
5. Setelah deployment selesai, buka https://ghalihhh.github.io/muslim/ melalui HTTPS. Periksa status instalasi/cache di **Tentang & instalasi**.
6. Uji ulang di perangkat nyata: Android Chrome, iOS Safari, desktop; setelah kunjungan pertama berhasil, matikan koneksi dan buka ulang. Pada iOS gunakan Bagikan → Tambah ke Layar Utama.

Alternatif Git dari folder hasil ekstrak (gunakan hanya untuk repo baru; jangan menimpa repo lama tanpa review):

```bash
git init -b main
git add .
git commit -m "Release Muslim v1.7.0"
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
node tests/reader-sim.cjs
node tests/ux-sim.cjs
node tests/sw-lifecycle.cjs
node tests/audio-sim.cjs
node tests/agenda-sim.cjs
node tests/knowledge-sim.cjs
node tests/events-sim.cjs
node tests/prayer-sim.cjs
node tests/prayer-ui-sim.cjs
node tests/guide-sim.cjs
python tests/http-assets.py
```

Smoke test browser (opsional; memerlukan Playwright dan Chromium):
```bash
npm install --no-save playwright
npx playwright install chromium
node tests/smoke.cjs
```
Untuk Chromium yang sudah ada, set CHROMIUM_PATH ke executable sebelum menjalankan smoke test. Jangan commit node_modules. Script smoke menyediakan server lokal dengan subpath /muslim/ dan menulis tangkapan layar ke /tmp.

**Status saat pengemasan v1.7.0:** Uji sintaks, hash naskah dan Quran, kecocokan 6.236 Latin, simulasi panduan salat, reader, fitur sebelumnya, cache 28 aset, MP3 Range, HTTP lokal dan ZIP lulus. Browser asli belum diuji karena runtime tidak tersedia. Pelafalan dan varian fiqih perlu telaah ahli sebelum publikasi. Lihat `tests/TEST-RESULTS.txt`.

**Uji manual sebelum main:** buka kalender, lompat ke 6 Januari 2027 (perkiraan sipil 27 Rajab 1448, bukan tanggal resmi), tambah/ubah/hapus kegiatan, cek titik penanda, bandingkan dengan kalender pemerintah resmi, unduh .ics dan impor secara manual pada aplikasi kalender. Periksa jam, tanggal, Unicode, dan ekspor catatan pribadi.  buka Pustaka Islam, cari 99, nama Arab, kata arti, hadis 5971, pilih tema Keluarga, simpan/hapus dan reload offline. Uji pembacaan Arab, tombol rujukan, layar kecil dan mode gelap.  buka agenda, tambah/ubah/hapus aktivitas, beri tanda, mundur satu tanggal, pilih tanggal dari kalender, isi jam yang sudah tiba dan abaikan pengingat, reload dan buka offline. Uji perangkat dengan jam yang berbeda dan saat pergantian tanggal; pengingat hanya tampil di beranda saat aplikasi aktif.  uji lebar 320/360/390 px dan desktop, buka seluruh modul, ubah ukuran bacaan, coba tema 52 dan tautan langsung, cari 2:255 dan kata "sabar", tandai Qur’an dan khutbah, simpan dua ayat berbeda, buka koleksi, hapus salah satu, cari doa Yunus, coba murottal kedua qari dan tiga mode (uji juga stop, perpindahan surah, tutup dialog dan offline), pindah halaman, pilih lokasi serta cek kalender. Pastikan progress/tasbih tetap setelah reload; matikan jaringan setelah cache siap, reload, dan buka Quran serta khutbah. Uji Chrome Android, Safari iOS dan desktop. Verifikasi metode serta jadwal dengan otoritas/masjid setempat.

**Rollback:** simpan commit sebelumnya di GitHub; jika pembaruan menimbulkan masalah, revert commit pembaruan melalui GitHub. Untuk memastikan cache klien berpindah ke rilis rollback, gunakan versi cache baru (misalnya 1.5.1-rollback) dan cocokkan penanda muslim-release serta daftar asetnya. Jangan mencoba menghapus seluruh data pengguna untuk memaksa pembaruan.

## Lisensi dan sumber

- Al-Qur’an: Quran JSON 3.1.2 oleh Risan Bagja Pradana, https://github.com/risan/quran-json — CC BY-SA 4.0, sumber terjemahan Indonesia pada paket: QuranEnc / Kementerian Agama RI. Data teks dan terjemahan tidak diubah; atribusi dan lisensi disertakan di index.html.
- Font Amiri Quran: SIL Open Font License 1.1, lisensi utuh di index.html.
- Adhan JS 4.4.3: MIT, copyright Batoul Apps; lisensi utuh di index.html. https://github.com/batoulapps/adhan-js
- Hadis dan ayat: tautan sumber pada setiap naskah/bacaan. Doa pagi/petang dan tidur/bangun antara lain HR Abu Dawud 5068 dan Bukhari 6324.
- Materi khutbah dari versi sebelumnya milik proyek; periksa hak publikasi dan validasi keagamaan sebelum publikasi luas. Tidak ada audit isi keagamaan menyeluruh pada rilis ini.

## Catatan penggunaan dan privasi

Jadwal dan Hijriah adalah estimasi, bukan penetapan resmi. Sesuaikan lokasi dan metode dengan pedoman otoritas/masjid. Data pilihan, favorit, penanda dan hitungan tinggal di localStorage; tidak ada akun, analitik atau sinkronisasi. Hapus data situs pada browser untuk menghapus semuanya. Lokasi disimpan hanya apabila opsi mengingat lokasi dicentang. Tautan luar tunduk pada kebijakan masing-masing situs. Browser dapat menghapus cache saat penyimpanan terbatas. Konten internal tersedia offline setelah cache berhasil, sumber eksternal termasuk murottal membutuhkan internet. Lihat PRIVACY.html dan TERMS.html. Kebijakan dan hak streaming perlu ditinjau pemilik proyek sebelum publikasi.

## Pemeliharaan

index.html memuat seluruh naskah, CSS dasar, dan logika ibadah lokal. quran-v110.js menyimpan data Quran persis tanpa transformasi. ux-v110.css/js adalah lapisan dashboard dan navigasi; app.js memuat kalender serta instalasi. events-v150.js/css adalah penanda Hijriah, kegiatan lokal dan ekspor iCalendar; app.js menyediakan navigasi tanggal kalender. knowledge-data-v140.js menyimpan konten pustaka; knowledge-v140.js/css memuat UI dan penyimpanan lokal. agenda-v130.js/css adalah agenda dan pengingat lokal; recitation-v120.js adalah pemutar streaming; reader-v120.css adalah gaya bacaan tambahan. PRIVACY.html dan TERMS.html menjelaskan penggunaan dan data. sw.js mendefinisikan daftar aset cache. Untuk rilis baru, naikkan versi di footer, meta muslim-release, manifest bila perlu, nama cache dan validasi rilis pada sw.js, status cache pada app.js, dan CHANGELOG; pastikan cache baru berhasil dibuat sebelum cache lama diganti. Ulangi validasi konten dan smoke test.
