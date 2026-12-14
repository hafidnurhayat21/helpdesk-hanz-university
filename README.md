# Portal Pengaduan dan Helpdesk Kampus — Hanz University

Proyek Ujian Akhir Semester (UAS) Mata Kuliah **Pemrograman Web 1** (Paket G). Aplikasi berbasis web interaktif untuk layanan pengaduan dan bantuan mahasiswa terpadu di lingkungan kampus fiktif **Hanz University**.

---

## Identitas Mahasiswa
- **Nama Lengkap:** Muhamad Hapidhnur
- **NIM:** `[Isi NIM Kamu]`
- **Program Studi:** Sistem Informasi S-1 (Semester 5)
- **Universitas:** Universitas Pamulang Kampus Serang
- **Nomor Absensi:** 14
- **Tema Proyek:** Website Pengaduan dan Helpdesk Kampus

---

## Deskripsi & Tujuan Pengembangan
Portal **Hanz University Helpdesk** dirancang untuk mempermudah civitas akademika dalam menyampaikan keluhan maupun kendala layanan kampus (Akademik & KRS, Sistem Informasi & E-Learning, Fasilitas Kampus, serta Keuangan) secara terpusat.

Tujuan pengembangan website ini adalah:
1. Menyediakan informasi kategori masalah, unit penanggung jawab (PIC), dan estimasi waktu penanganan secara transparan.
2. Menyediakan formulir pengaduan dengan validasi masukan yang akurat guna mencegah data kosong atau format kontak yang keliru.
3. Mengelola daftar tiket laporan secara dinamis (menambah, mencari, menyaring berdasarkan kategori, dan menghapus laporan) menggunakan penyimpanan lokal browser (`localStorage`).

---

## Daftar Fitur Utama
1. **Header & Navigasi Portal Kampus:** Navigasi halus menuju bagian Beranda, Panduan & FAQ, Formulir Pengaduan, dan Daftar Laporan, dilengkapi ringkasan statistik laporan secara real-time.
2. **Panduan & Kategori Layanan (AJAX + JSON):** Memuat daftar kategori masalah, PIC, estimasi respon, dan FAQ dari file `data/panduan.json` tanpa memuat ulang halaman, dilengkapi indikator status berhasil/gagal serta efek buka-tutup panel (`.slideToggle()`).
3. **Formulir Pengaduan & Validasi Ketat:** Pemeriksaan kolom wajib, panjang karakter minimal, format NIM angka, validasi email, pola nomor WhatsApp (`08`/`62`), penghitung karakter otomatis, pencegahan submit bawaan (`preventDefault()`), serta notifikasi keberhasilan/kesalahan.
4. **Pengelolaan Data Laporan:** Menampilkan tiket dalam tabel responsif, pencarian langsung berdasarkan kata kunci, penyaringan per kategori, dan penghapusan tiket dengan animasi (`.fadeOut()` & `.remove()`).
5. **Desain Responsif:** Menyesuaikan tata letak secara otomatis pada layar komputer (desktop) maupun smartphone.

---

## Teknologi yang Digunakan
- **HTML5 Semantik:** Penggunaan tag `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, dan `<footer>`.
- **CSS3:** Tata letak CSS Grid & Flexbox, variabel warna tema portal kampus, serta `@media` query untuk tampilan responsif.
- **JavaScript (ES6+):** Pengolahan array objek, perulangan (`for` dengan `continue`), percabangan, fungsi, penyimpanan `localStorage`, manipulasi DOM, dan `addEventListener()`.
- **jQuery (v3.7.1):** Selector ID/class/tag, manipulasi konten (`.text()`, `.html()`, `.val()`), manipulasi elemen (`.append()`, `.remove()`), efek tampilan (`.slideToggle()`, `.fadeOut()`), event (`.click()`, `.keyup()`, `.change()`, `.mouseenter()`, `.mouseleave()`), serta delegasi event `.on()` untuk elemen dinamis.
- **AJAX & JSON:** Pengambilan data asinkron menggunakan `$.ajax()` dari berkas `data/panduan.json`.

---

## Struktur Folder Proyek
```text
helpdesk-hanz-university/
├── index.html          # Halaman utama portal helpdesk (HTML5 semantik)
├── css/
│   └── style.css       # Stylesheet tema portal kampus & responsivitas
├── js/
│   └── app.js          # Logika JavaScript, validasi, DOM, jQuery & AJAX
├── data/
│   └── panduan.json    # Sumber data JSON kategori layanan & FAQ
├── assets/
│   └── screenshots/    # Dokumentasi tangkapan layar aplikasi
└── README.md           # Dokumentasi proyek UAS