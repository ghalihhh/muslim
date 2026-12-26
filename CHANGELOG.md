# Changelog

## 1.7.0 — 2026-12-26 (kandidat)
- Panduan salat fardu 5 waktu dengan langkah otomatis 2/3/4 rakaat, Arab, Latin, arti, rujukan, mode baca semua dan toggle.
- Latin Indonesia untuk 6.236 ayat dari Quran JSON id-skb, serta dzikir, doa, koleksi ayat, pencarian dan 20 hadis.
- Teks lama dan rekaman adzan tetap identik. Cache 28 aset, data Latin lokal; tidak ada request API baru.
- Uji data dan simulasi lulus; verifikasi ahli dan browser fisik masih diperlukan. Belum dipublikasikan.

## 1.6.0 — 2026-12-26 (kandidat)
- Kiblat: sensor absolut dan izin Safari iOS, posisi potret/mendatar, fallback diagram tetap.
- Adzan reguler dan Subuh lokal, kontrol manual serta pengingat opt-in saat halaman aktif; tidak menjamin alarm latar belakang.
- Cache 25 aset termasuk MP3, HTTP Range untuk Safari, dokumentasi, privasi serta tes regresi.
- Isi khutbah/sirah dan Al-Qur’an tidak berubah. Belum dipublikasikan.

## 1.5.0 — 2026-12-26 (kandidat)
- Kalender & kegiatan: 11 jenis penanda hari penting Hijriah sipil, 13 tanggal, ringkasan berikutnya, daftar bulanan dan lompat tanggal.
- 100 kegiatan pribadi lokal: tanggal, jam opsional, kategori, catatan, tambah/ubah/hapus. Ekspor .ics manual, tanpa alarm atau sinkronisasi.
- Penanda hanya perkiraan, tautan resmi Kemenag dan catatan perbedaan historis/penetapan.
- Privasi mencakup kegiatan; 21 aset precache. Seluruh konten dan simulasi regresi lulus; browser asli dan impor kalender nyata belum teruji. Belum dipublikasikan.

## 1.4.0 — 2026-12-26 (kandidat)
- Pustaka Islam: 99 Asmaul Husna (daftar populer, padanan ringkas), 20 hadis pilihan Bukhari/Muslim dengan petikan Arab, ringkasan, enam tema dan rujukan lengkap.
- Pencarian Arab/Latin, makna, tema dan nomor; filter, pagination, koleksi tersimpan lokal.
- Privasi dan penghapusan data mencakup pustaka; precache 19 aset dan upgrade dari v1.3.0.
- Validasi data dan simulasi UI lulus; sumber, batasan dan uji manual didokumentasikan. Browser asli belum dapat dijalankan. Belum dipublikasikan.

## 1.3.0 — 2026-12-26 (kandidat)
- Agenda ibadah harian pribadi, maksimum 12 aktivitas, tambah/ubah/hapus, checkbox dan ringkasan beranda.
- Riwayat 31 hari serta integrasi kalender.
- Pengingat visual dengan jam perangkat, opsi per aktivitas dan abaikan hari ini. Tidak ada alarm latar belakang, push, atau izin notifikasi.
- Privasi: data agenda lokal serta termasuk penghapusan data Muslim. Precache 16 aset.
- Regresi konten dan simulasi lulus; browser nyata perlu verifikasi. Belum dipublikasikan.

## 1.2.0 — 2026-12-26 (kandidat)
- Murottal per ayat dengan dua pilihan qari, putar satu ayat, ulang, dan rangkaian hingga akhir surah; streaming eksternal, tanpa cache audio.
- Koleksi ayat tersimpan, terpisah dari penanda baca; hapus data mencakup koleksi.
- 22 doa dan pencarian judul; referensi QS 2:255.
- Halaman privasi/ketentuan; 14 aset precache.
- Hash seluruh naskah dan Quran tetap cocok; logika fitur diuji lewat simulasi. Browser dan streaming nyata belum berhasil diuji. Belum dipublikasikan.

## 1.1.0 — 2026-12-26
- Dashboard ringkas, enam waktu salat hari ini, peringatan lokasi contoh, tanggal dan kartu lanjut membaca.
- Navigasi bawah dan katalog Bekal Mimbar terpisah; tautan #tema tetap kompatibel.
- Mode fokus mimbar, pencarian kata jamak khutbah, pencarian referensi ayat dan teks/terjemahan Al-Qur’an.
- Lazy load data Al-Qur’an, tanpa mengubah satu ayat atau terjemahan. Tasbih tidak membutuhkan data tersebut.
- Pengaturan terpusat, kontrol privasi dengan konfirmasi, preferensi lama tetap kompatibel.
- Precache 10 aset, migrasi v1.0.0, penanganan cache gagal dan tombol pembaruan.
- Hash 52 artikel dan data Quran cocok dengan snapshot GitHub 20e7354.
- Kandidat rilis: situs lama diaudit langsung; pengujian browser v1.1.0 belum berhasil dijalankan pada lingkungan ini. Simulasi dan skrip smoke test disertakan. Belum dipublikasikan.

## 1.0.0 — 2026-12-26
- Identitas Muslim, logo crescent/star, favicon dan ikon PWA.
- Bekal Mimbar dipertahankan sebagai modul 52 khutbah dan 52 sirah; isi artikel identik dengan sumber versi 7.
- Mengintegrasikan salinan pengembangan lokal Al-Qur’an lengkap, dzikir pilihan, doa pilihan dan tasbih.
- Mempertahankan kalkulasi waktu salat, lokasi, kiblat, penanda dan pengaturan naskah.
- Menambahkan kalender Hijriah sipil bulanan yang terhubung dengan waktu salat.
- Memperbarui halaman utama, grid modul, identitas warna emerald/gold dan panduan instalasi.
- Menambahkan manifest, ikon maskable, service worker dengan precache dan rute relatif GitHub Pages.
- Menambahkan validasi data dan simulasi kalkulasi/cache, serta script smoke test browser untuk verifikasi lanjutan.
- Batas rilis: UI hanya bahasa Indonesia; data terjemahan Al-Qur’an Indonesia; tidak ada audio, GPS sensor kompas, backend atau sinkronisasi. Pengujian browser end-to-end belum tersedia pada lingkungan pengemasan.
