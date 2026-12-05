# Product Requirements Document (PRD)
# New Year 2027 Experience

**Tagline:** Celebrate Every Second.

| Informasi | Detail |
|---|---|
| Product Name | New Year 2027 Experience |
| Product Type | Interactive Digital Celebration Platform |
| Version | 1.0 |
| Status | Initial Draft |
| Target Launch | 31 December 2026 |
| Target Celebration | 1 January 2027 |
| Primary Timezone | Asia/Jakarta (UTC+7) |
| Platform | Responsive Web Application |

---

## 1. Product Overview

New Year 2027 Experience merupakan platform perayaan digital interaktif yang dirancang untuk memberikan pengalaman menyambut pergantian tahun 2026 menuju 2027.

Platform ini tidak hanya menyediakan fitur countdown, tetapi juga menghadirkan pertunjukan kembang api digital, musik perayaan, interaksi komunitas, pencatatan resolusi, dan pembuatan kartu ucapan digital.

Tujuan utama produk adalah mengubah pengalaman menunggu pergantian tahun menjadi aktivitas digital yang menyenangkan, interaktif, dan berkesan.

## 2. Problem Statement

Sebagian besar website countdown Tahun Baru hanya berfokus pada tampilan waktu yang tersisa.

Pengalaman pengguna biasanya berakhir setelah countdown mencapai nol. Selain itu, pengguna tidak memiliki banyak kesempatan untuk berpartisipasi dalam perayaan atau berbagi harapan dengan orang lain.

New Year 2027 Experience hadir untuk mengatasi keterbatasan tersebut melalui pengalaman perayaan digital yang mencakup fase sebelum, selama, dan setelah pergantian tahun.

## 3. Product Goals

1. Menyediakan countdown real-time menuju Tahun Baru 2027.
2. Menghadirkan simulasi kembang api yang interaktif.
3. Menciptakan pengalaman perayaan yang menarik melalui musik dan animasi.
4. Memungkinkan pengguna berbagi harapan Tahun Baru.
5. Menyediakan ruang untuk membuat dan menyimpan resolusi pribadi.
6. Mendukung interaksi komunitas secara real-time.
7. Memberikan pengalaman responsif di desktop maupun perangkat mobile.

## 4. Target Users

### Primary Users
- Masyarakat umum yang ingin merayakan Tahun Baru 2027.
- Anak muda yang menyukai pengalaman digital interaktif.
- Pengguna yang ingin berbagi harapan dan ucapan Tahun Baru.

### Secondary Users
- Komunitas atau kelompok pertemanan.
- Pengelola platform yang bertugas melakukan moderasi konten.

## 5. User Roles

| Role | Permissions |
|---|---|
| Guest | Melihat countdown, menggunakan fireworks, dan menjelajahi konten publik |
| Registered User | Mengelola profil, membuat wishes, resolusi, dan kartu ucapan |
| Admin | Mengelola pengguna, moderasi wishes, dan mengelola konten platform |

## 6. Functional Requirements

### FR-01: Live Countdown
- Menampilkan hari, jam, menit, dan detik menuju 1 Januari 2027 pukul 00.00 WIB.
- Countdown diperbarui setiap detik.
- Menggunakan waktu target absolut dan zona waktu yang jelas.
- Menangani kondisi setelah waktu target tercapai.
- Mendukung pilihan zona waktu pengguna.

### FR-02: Interactive Fireworks Simulator
- Menampilkan animasi kembang api berbasis HTML5 Canvas.
- Pengguna dapat meluncurkan kembang api melalui klik atau sentuhan.
- Menyediakan variasi warna dan efek ledakan.
- Mendukung mode otomatis dan manual.
- Menyediakan pengaturan intensitas animasi.

### FR-03: Celebration Music
- Menyediakan pilihan musik perayaan.
- Mendukung play, pause, dan pengaturan volume.
- Menyediakan kontrol mute.
- Tidak memutar audio otomatis sebelum interaksi pengguna.
- Menggunakan aset audio yang legal untuk digunakan.

### FR-04: Midnight Celebration Mode
- Diaktifkan ketika waktu target tercapai.
- Menghentikan countdown.
- Menampilkan ucapan Happy New Year 2027.
- Memulai pertunjukan kembang api otomatis.
- Mengaktifkan efek visual dan audio sesuai preferensi pengguna.
- Menyediakan akses ke fitur perayaan lainnya.

### FR-05: User Authentication
- Registrasi akun.
- Login dan logout.
- Pengelolaan profil pengguna.
- Pengaturan keamanan akun.
- Pembatasan akses berdasarkan role.

### FR-06: Wishing Wall
- Pengguna terdaftar dapat mengirimkan pesan harapan.
- Pesan dapat ditampilkan pada halaman publik.
- Pengguna dapat mengelola pesan miliknya sendiri.
- Pesan publik diperbarui secara real-time.
- Admin dapat menyembunyikan atau menghapus pesan yang melanggar aturan.
- Mendukung validasi dan pembatasan spam.

### FR-07: New Year Resolution
- Pengguna dapat membuat resolusi pribadi.
- Pengguna dapat mengedit dan menghapus resolusi.
- Pengguna dapat menandai resolusi sebagai selesai.
- Resolusi bersifat privat secara default.
- Pengguna dapat mengatur visibilitas jika ingin membagikannya.

### FR-08: Greeting Card Generator
- Menyediakan beberapa template kartu ucapan.
- Pengguna dapat memasukkan nama dan pesan.
- Menampilkan preview kartu.
- Mendukung pengunduhan hasil dalam format gambar.
- Menyediakan fitur berbagi hasil kartu.

### FR-09: World Clock
- Menampilkan waktu beberapa kota di dunia.
- Menampilkan status pergantian tahun berdasarkan zona waktu.
- Menggunakan database zona waktu yang konsisten.

### FR-10: Admin Dashboard
- Menampilkan ringkasan statistik platform.
- Mengelola pengguna.
- Melakukan moderasi Wishing Wall.
- Mengelola template kartu ucapan.
- Memantau aktivitas platform.

## 7. Non-Functional Requirements

### Performance
- Countdown harus berjalan lancar dan tidak bergantung pada request server setiap detik.
- Animasi kembang api harus menyesuaikan kemampuan perangkat.
- Halaman utama harus dioptimalkan untuk pemuatan cepat.
- Query database dan broadcasting harus dirancang agar mampu menghadapi lonjakan pengunjung.

### Security
- Password disimpan menggunakan hashing yang aman.
- Endpoint API dilindungi autentikasi dan otorisasi.
- Validasi dilakukan di sisi server.
- Perlindungan terhadap XSS, CSRF, SQL Injection, dan spam.
- Pembatasan request untuk endpoint sensitif.
- Pesan pengguna harus melalui mekanisme moderasi.

### Usability
- Desain responsif untuk desktop, tablet, dan mobile.
- Navigasi mudah dipahami.
- Mendukung kontrol animasi dan audio.
- Menyediakan tampilan yang nyaman bagi pengguna.
- Memperhatikan aksesibilitas dan preferensi reduced motion.

### Reliability
- Countdown menggunakan sumber waktu yang konsisten.
- Fitur inti tetap berjalan ketika koneksi terputus.
- Kegagalan broadcasting tidak boleh menghentikan countdown.
- Sistem harus menangani kondisi lonjakan trafik.

## 8. MVP Prioritization

### Must Have (P0)
- Landing page.
- Live Countdown.
- Interactive Fireworks Simulator.
- Celebration Music.
- Midnight Celebration Mode.
- User Authentication.
- Wishing Wall dasar.
- Admin moderation dasar.

### Should Have (P1)
- New Year Resolution.
- Real-time Wishing Wall.
- User Profile.
- Greeting Card Generator.
- Dashboard statistik admin.

### Could Have (P2)
- World Clock.
- Personal Celebration History.
- Variasi template kartu.
- Fitur tambahan komunitas.

## 9. Success Metrics

- Countdown dapat mencapai waktu target secara akurat.
- Pengunjung dapat menggunakan simulator kembang api.
- Pengguna dapat membuat dan mengirim wishes.
- Pesan publik dapat ditampilkan tanpa refresh manual.
- Pengguna dapat membuat resolusi dan kartu ucapan.
- Halaman utama dapat digunakan di perangkat mobile.
- Tidak terdapat masalah kritis yang menghambat pengalaman perayaan.

## 10. Initial Data Entities

| Entity | Purpose |
|---|---|
| users | Menyimpan data akun pengguna |
| roles | Menyimpan jenis role pengguna |
| wishes | Menyimpan pesan harapan |
| resolutions | Menyimpan resolusi pengguna |
| greeting_cards | Menyimpan konfigurasi kartu ucapan |
| card_templates | Menyimpan template kartu |
| moderation_logs | Mencatat aktivitas moderasi |
| user_preferences | Menyimpan preferensi pengguna |

## 11. Development Constraints

- Target peluncuran utama adalah 31 Desember 2026.
- Pengembangan dilakukan secara bertahap.
- Fitur P0 harus diprioritaskan sebelum fitur tambahan.
- Kembang api harus berjalan di sisi client.
- Penggunaan audio dan visual harus memperhatikan lisensi.
- Infrastruktur harus mempertimbangkan kemungkinan lonjakan pengunjung saat pergantian tahun.
- Fitur komunitas harus memiliki mekanisme moderasi.

## 12. Out of Scope

Untuk versi awal, produk tidak mencakup:
- Aplikasi native Android dan iOS.
- Sistem pembayaran.
- Live video streaming.
- Chat pribadi antar pengguna.
- Sistem pertemanan dan follow.
- Pengiriman hadiah digital berbayar.

## 13. Acceptance Criteria

Produk dapat dinyatakan siap diluncurkan apabila:

1. Countdown menampilkan waktu yang benar menuju target Tahun Baru 2027.
2. Countdown tidak bergantung pada manipulasi jam perangkat.
3. Fireworks dapat dijalankan menggunakan mouse dan layar sentuh.
4. Musik memiliki kontrol pengguna.
5. Midnight Celebration Mode dapat diaktifkan secara otomatis.
6. Pengguna dapat mendaftar dan login.
7. Pengguna dapat membuat wishes dan resolusi.
8. Admin dapat memoderasi pesan publik.
9. Website dapat digunakan pada perangkat desktop dan mobile.
10. Tidak ada bug kritis pada fitur inti.

---

**Document Status:** Initial Product Requirements Draft

**Next Step:** Finalize PRD, define UX/UI specifications, establish technical architecture, and begin MVP implementation.