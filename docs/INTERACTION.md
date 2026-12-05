# INTERACTION SPECIFICATION
## New Year 2027 Experience

**Project:** New Year 2027 Experience  
**Tagline:** Celebrate Every Second  
**Document:** Interaction Specification  
**Version:** 1.0  
**Status:** Initial Baseline  
**Last Updated:** 5 December 2026

---

## 1. Purpose

Dokumen ini mendefinisikan perilaku interaksi antara pengguna dan sistem New Year 2027 Experience.

Interaction Specification menjadi pedoman implementasi frontend dan backend agar setiap fitur memiliki alur interaksi, respons sistem, validasi, status, serta penanganan kesalahan yang konsisten.

Dokumen ini melengkapi:

- `PRD.md` — kebutuhan dan prioritas produk.
- `TECHNICAL-DECISIONS.md` — keputusan teknologi dan arsitektur.
- `UX-SPEC.md` — spesifikasi pengalaman dan struktur antarmuka.
- `DESIGN-SYS.md` — identitas visual dan komponen antarmuka.

### 1.1 Objectives

1. Mendefinisikan interaksi setiap fitur secara konsisten.
2. Memastikan pengalaman pengguna tetap intuitif bagi Guest maupun Registered User.
3. Menentukan respons sistem terhadap tindakan pengguna.
4. Mendefinisikan state dan error handling.
5. Menjaga sinkronisasi waktu perayaan secara akurat.
6. Menjadi acuan implementasi, pengujian, dan acceptance criteria.

---

## 2. Interaction Principles

Seluruh interaksi harus mengikuti prinsip berikut.

| Principle | Description |
|---|---|
| Immediate Feedback | Sistem memberikan respons setelah pengguna melakukan tindakan. |
| User Control | Pengguna memiliki kendali atas audio, animasi, dan preferensi interaksi. |
| Progressive Disclosure | Informasi dan kontrol lanjutan ditampilkan sesuai kebutuhan. |
| Consistency | Komponen dan perilaku interaksi memiliki pola yang konsisten. |
| Accessibility | Interaksi dapat dilakukan melalui keyboard, touch, maupun pointer. |
| Resilience | Sistem tetap dapat digunakan ketika koneksi atau layanan realtime terganggu. |
| Privacy | Data pribadi dan resolusi pengguna dilindungi sesuai hak akses. |

### 2.1 Interaction Feedback

Setiap tindakan pengguna harus menghasilkan feedback yang sesuai.

| Feedback | Usage |
|---|---|
| Visual Feedback | Perubahan tampilan, warna, animasi, atau status komponen. |
| Loading Feedback | Indikator ketika sistem sedang memproses permintaan. |
| Success Feedback | Konfirmasi bahwa tindakan berhasil. |
| Error Feedback | Penjelasan ketika tindakan gagal. |
| Empty State | Informasi ketika belum tersedia data. |
| Disabled State | Menandakan tindakan tidak dapat dilakukan. |

Feedback tidak boleh hanya bergantung pada warna atau animasi. Status penting harus tetap dapat dipahami melalui teks atau informasi aksesibel.

---

## 3. User Roles and Permissions

Sistem mendukung tiga jenis pengguna.

| Role | Description |
|---|---|
| Guest | Pengguna tanpa akun. |
| Registered User | Pengguna yang memiliki akun dan sudah login. |
| Admin | Pengguna yang memiliki hak pengelolaan platform. |

### 3.1 Guest Interaction

Guest dapat:

- Melihat countdown.
- Menggunakan fireworks simulator.
- Memutar musik perayaan setelah interaksi pengguna.
- Mengakses Midnight Celebration.
- Melihat Wishing Wall yang telah dipublikasikan.
- Membuat greeting card.
- Melihat world clock.
- Mengakses halaman autentikasi.

Guest tidak dapat:

- Mengirim ucapan publik.
- Mengelola resolusi pribadi.
- Mengakses profil pengguna.
- Mengakses dashboard admin.

### 3.2 Registered User Interaction

Registered User mendapatkan seluruh kemampuan Guest, ditambah:

- Mengirim ucapan.
- Mengelola resolusi pribadi.
- Mengakses profil.
- Mengelola informasi akun.

Pengguna hanya dapat mengubah atau menghapus data miliknya sendiri, kecuali terdapat izin administratif yang secara eksplisit diberikan.

### 3.3 Admin Interaction

Admin dapat:

- Mengakses dashboard administrasi.
- Melihat dan memoderasi ucapan.
- Menyetujui atau menolak ucapan.
- Mengelola template greeting card.
- Melihat statistik platform.
- Melihat catatan aktivitas moderasi.

Admin tidak boleh mengakses resolusi pribadi pengguna tanpa dasar kewenangan yang ditentukan oleh kebijakan platform.

---

## 4. Global Interaction Behavior

### 4.1 Navigation

Navigasi utama harus memberikan akses yang konsisten ke fitur utama.

Ketentuan:

1. Navigasi dapat digunakan melalui pointer, touch, dan keyboard.
2. Halaman aktif memiliki indikator visual yang jelas.
3. Pengguna dapat kembali ke halaman utama tanpa kehilangan konteks yang diperlukan.
4. Navigasi mobile menggunakan pola yang sesuai dengan ukuran layar.
5. Halaman yang memerlukan autentikasi harus memberikan arahan login ketika Guest mencoba mengaksesnya.

### 4.2 Button Interaction

Setiap tombol harus memiliki:

- Default state.
- Hover state jika menggunakan pointer.
- Focus state.
- Active state.
- Disabled state.
- Loading state jika melakukan proses asynchronous.

Tombol yang memicu proses penyimpanan harus mencegah pengiriman berulang selama permintaan masih berlangsung.

### 4.3 Modal and Dialog

Modal digunakan untuk tindakan yang membutuhkan perhatian atau konfirmasi.

Perilaku:

1. Modal dapat dibuka melalui tindakan pengguna.
2. Modal dapat ditutup melalui tombol close.
3. Modal mendukung tombol Escape jika tidak sedang menjalankan proses yang tidak boleh dibatalkan.
4. Fokus keyboard dipertahankan di dalam modal selama modal aktif.
5. Setelah modal ditutup, fokus dikembalikan ke elemen pemicu.
6. Tindakan destruktif membutuhkan konfirmasi.

### 4.4 Form Interaction

Form harus menyediakan:

- Label yang jelas.
- Validasi input.
- Pesan kesalahan yang mudah dipahami.
- Indikator proses penyimpanan.
- Feedback keberhasilan.
- Pencegahan pengiriman berulang.

Validasi frontend bertujuan memberikan feedback cepat. Validasi backend tetap menjadi sumber keputusan akhir.

---

## 5. Live Countdown Interaction

### 5.1 Overview

Countdown menampilkan waktu tersisa menuju:

**1 Januari 2027 pukul 00.00.00 WIB (Asia/Jakarta).**

Target waktu:

`2027-01-01T00:00:00+07:00`

Countdown merupakan fitur utama yang harus tetap berjalan meskipun pengguna tidak login.

### 5.2 Interaction Flow

1. Pengguna membuka halaman utama.
2. Frontend meminta informasi waktu server.
3. Sistem melakukan sinkronisasi waktu.
4. Countdown mulai menampilkan sisa waktu.
5. Countdown diperbarui setiap detik secara lokal.
6. Ketika memasuki 10 detik terakhir, sistem mengaktifkan tampilan approaching.
7. Ketika target waktu tercapai, sistem mengaktifkan Midnight Celebration.
8. Pengunjung yang datang setelah pergantian tahun langsung melihat kondisi celebrating.

### 5.3 Countdown States

| State | Behavior |
|---|---|
| Upcoming | Menampilkan hari, jam, menit, dan detik tersisa. |
| Approaching | Mengaktifkan visual khusus pada 10 detik terakhir. |
| Celebrating | Menampilkan pesan Happy New Year 2027 dan efek perayaan. |
| Completed | Mempertahankan tampilan perayaan setelah transisi awal selesai. |
| Synchronizing | Menampilkan indikator ketika sinkronisasi waktu berlangsung. |
| Sync Error | Menampilkan informasi jika waktu server tidak dapat diperoleh. |

### 5.4 Time Synchronization

Aturan:

1. Backend menjadi sumber waktu referensi.
2. Browser menghitung countdown secara lokal.
3. Frontend tidak boleh mengirim request setiap detik hanya untuk memperbarui countdown.
4. Sinkronisasi ulang dilakukan secara berkala.
5. Sinkronisasi ulang juga dilakukan ketika tab kembali aktif setelah berada di background.
6. Sistem harus tetap dapat menentukan status perayaan ketika pengguna membuka halaman setelah target waktu.
7. Countdown tidak boleh menampilkan nilai negatif.

Jika sinkronisasi gagal, sistem dapat menggunakan estimasi waktu lokal sebagai fallback dengan indikator bahwa waktu belum tersinkronisasi.

### 5.5 Approaching Interaction

Pada 10 detik terakhir:

- Tampilan angka countdown menjadi lebih menonjol.
- Animasi transisi dapat diaktifkan.
- Efek visual tetap memperhatikan pengaturan reduced motion.
- Sistem tidak boleh memutar audio secara otomatis.

### 5.6 Acceptance Criteria

- Countdown menampilkan waktu berdasarkan target WIB.
- Countdown diperbarui tanpa request backend setiap detik.
- Perubahan jam perangkat tidak menjadi satu-satunya acuan waktu.
- Countdown tidak menghasilkan nilai negatif.
- Pengguna yang datang setelah tengah malam langsung melihat status perayaan.

---

## 6. Fireworks Simulator Interaction

### 6.1 Overview

Fireworks Simulator memberikan pengalaman interaktif untuk membuat efek kembang api menggunakan HTML5 Canvas dan JavaScript.

Fitur ini dapat digunakan oleh Guest maupun Registered User.

### 6.2 Interaction Flow

1. Pengguna membuka halaman utama atau area fireworks.
2. Canvas diinisialisasi.
3. Sistem menampilkan animasi otomatis jika fitur auto-fireworks aktif.
4. Pengguna melakukan klik atau touch pada area canvas.
5. Sistem membuat efek kembang api pada posisi interaksi.
6. Partikel bergerak dan menghilang sesuai animasi.
7. Pengguna dapat mengubah preferensi efek.

### 6.3 User Controls

| Control | Behavior |
|---|---|
| Auto Fireworks | Mengaktifkan atau menonaktifkan kembang api otomatis. |
| Manual Launch | Membuat kembang api pada posisi klik atau touch. |
| Color Selection | Memilih warna efek kembang api. |
| Intensity | Mengatur jumlah atau kepadatan efek. |
| Pause | Menghentikan sementara animasi. |
| Resume | Melanjutkan animasi. |
| Clear | Menghapus seluruh partikel yang sedang ditampilkan. |

### 6.4 Interaction Rules

1. Klik atau touch pada canvas menghasilkan efek kembang api.
2. Posisi efek mengikuti lokasi interaksi pengguna.
3. Interaksi tidak boleh mengganggu scroll halaman pada area kontrol.
4. Pengguna dapat menghentikan animasi.
5. Sistem membatasi jumlah partikel untuk menjaga performa.
6. Animasi menggunakan `requestAnimationFrame`.
7. Sistem menyesuaikan kualitas efek berdasarkan kemampuan perangkat.
8. Pengaturan reduced motion harus dihormati.
9. Ketika tab tidak aktif, animasi dapat dihentikan atau dikurangi.

### 6.5 Performance Behavior

Batas partikel harus dapat dikonfigurasi dan diuji berdasarkan performa perangkat.

Sistem tidak boleh menghasilkan partikel tanpa batas.

Ketika performa menurun:

- Kurangi jumlah partikel.
- Kurangi intensitas efek.
- Hentikan animasi yang tidak diperlukan.
- Pertahankan fungsi manual launch jika memungkinkan.

### 6.6 Acceptance Criteria

- Klik dan touch dapat menghasilkan kembang api.
- Kontrol auto-fireworks berfungsi.
- Pengguna dapat mengubah intensitas dan warna.
- Animasi dapat dihentikan dan dilanjutkan.
- Sistem membatasi penggunaan partikel.
- Pengalaman tetap dapat digunakan pada layar mobile.

---

## 7. Celebration Music Interaction

### 7.1 Overview

Celebration Music menyediakan audio untuk mendukung suasana pergantian tahun.

Pemutaran audio sepenuhnya dikendalikan pengguna.

### 7.2 Interaction Flow

1. Pengguna membuka halaman.
2. Audio berada dalam kondisi stopped.
3. Pengguna menekan tombol Play.
4. Browser mencoba memulai pemutaran audio.
5. Jika berhasil, status berubah menjadi playing.
6. Pengguna dapat pause, resume, atau mengatur volume.

### 7.3 Audio Controls

| Control | Behavior |
|---|---|
| Play | Memulai audio setelah interaksi pengguna. |
| Pause | Menghentikan sementara audio. |
| Resume | Melanjutkan audio. |
| Volume | Mengatur tingkat suara. |
| Mute | Menonaktifkan suara sementara. |

### 7.4 Audio States

| State | Description |
|---|---|
| Stopped | Audio belum diputar. |
| Loading | Audio sedang dimuat. |
| Playing | Audio sedang diputar. |
| Paused | Audio dihentikan sementara. |
| Muted | Audio dalam kondisi tanpa suara. |
| Error | Audio gagal dimuat atau diputar. |

### 7.5 Interaction Rules

1. Audio tidak boleh autoplay tanpa interaksi pengguna.
2. Kegagalan autoplay tidak boleh mengganggu fitur lain.
3. Tombol Play harus memberikan feedback jika audio gagal dimulai.
4. Volume harus dapat diatur pengguna.
5. Pengguna dapat menghentikan audio kapan saja.
6. Audio harus berhenti ketika pengguna secara eksplisit memilih Stop jika kontrol Stop disediakan.
7. Status audio tidak boleh diasumsikan berhasil hanya karena tombol Play ditekan.

### 7.6 Acceptance Criteria

- Audio hanya dimulai setelah interaksi pengguna.
- Play, Pause, Resume, dan Volume berfungsi.
- Kegagalan audio tidak menyebabkan halaman gagal digunakan.
- Status audio ditampilkan secara akurat.

---

## 8. Midnight Celebration Interaction

### 8.1 Overview

Midnight Celebration adalah transisi utama ketika countdown mencapai 1 Januari 2027 pukul 00.00 WIB.

Fitur ini menggabungkan countdown, visual perayaan, dan fireworks.

### 8.2 Interaction Flow

1. Countdown mencapai nol.
2. Sistem memvalidasi status waktu.
3. Status countdown berubah menjadi celebrating.
4. Pesan Happy New Year 2027 ditampilkan.
5. Efek fireworks diaktifkan.
6. Elemen visual mengalami transisi menuju celebration mode.
7. Pengguna dapat melanjutkan interaksi dengan fireworks dan fitur lainnya.

### 8.3 Transition Rules

- Transisi hanya boleh terjadi satu kali pada setiap sesi tampilan.
- Sistem harus menangani pengguna yang membuka halaman setelah pergantian tahun.
- Sistem tidak boleh menunggu event countdown lokal jika waktu target sudah terlewati.
- Animasi tidak boleh menghalangi akses navigasi dan kontrol.
- Efek perayaan dapat dikurangi berdasarkan preferensi perangkat.

### 8.4 Accessibility

Pengguna dengan preferensi reduced motion tetap harus mendapatkan pesan perayaan tanpa animasi intensif.

Pesan utama harus dapat dibaca oleh screen reader.

### 8.5 Acceptance Criteria

- Perayaan aktif ketika target waktu tercapai.
- Pengguna yang datang terlambat tetap melihat celebration mode.
- Transisi tidak berjalan berulang kali.
- Navigasi tetap dapat digunakan selama perayaan berlangsung.

---

## 9. Wishing Wall Interaction

### 9.1 Overview

Wishing Wall merupakan fitur untuk berbagi ucapan dan harapan menyambut tahun 2027.

Guest dapat melihat ucapan yang telah disetujui. Hanya Registered User yang dapat mengirim ucapan.

### 9.2 Submit Wish Flow

1. Pengguna membuka Wishing Wall.
2. Pengguna yang belum login diarahkan ke halaman autentikasi ketika mencoba mengirim ucapan.
3. Registered User membuka form ucapan.
4. Pengguna memasukkan pesan.
5. Frontend memvalidasi input dasar.
6. Pengguna menekan tombol Submit.
7. Backend memvalidasi dan menyimpan ucapan.
8. Ucapan mendapatkan status pending.
9. Sistem menampilkan konfirmasi bahwa ucapan menunggu moderasi.
10. Ucapan tidak langsung muncul di publik.

### 9.3 Wish States

| State | Description |
|---|---|
| Draft | Pesan masih dalam proses pengisian dan belum dikirim. |
| Submitting | Permintaan sedang dikirim. |
| Pending | Ucapan menunggu persetujuan admin. |
| Approved | Ucapan telah disetujui dan dapat ditampilkan. |
| Rejected | Ucapan ditolak oleh admin. |
| Failed | Pengiriman gagal. |

### 9.4 Validation Rules

- Pesan wajib diisi.
- Pesan harus memenuhi batas panjang yang ditetapkan backend.
- Input harus dibersihkan dan ditampilkan secara aman.
- Sistem menerapkan rate limiting.
- Pesan yang dikirim harus melalui moderasi.
- Pengguna tidak boleh mengirim permintaan berulang secara tidak sengaja.

Batas panjang pesan harus ditetapkan sebagai konfigurasi dan diselaraskan dengan implementasi database serta PRD.

### 9.5 Public Display

Hanya ucapan berstatus approved yang boleh ditampilkan.

Informasi yang dapat ditampilkan:

- Nama tampilan pengguna.
- Isi ucapan.
- Waktu publikasi.

Data pribadi seperti email dan informasi akun tidak boleh ditampilkan.

### 9.6 Realtime Behavior

Laravel Reverb digunakan untuk menyampaikan pembaruan ucapan yang telah disetujui.

Alur:

1. Admin menyetujui ucapan.
2. Backend memperbarui status menjadi approved.
3. Sistem memancarkan event publikasi.
4. Pengguna yang sedang membuka Wishing Wall menerima event.
5. Ucapan baru ditampilkan tanpa reload halaman.

Event realtime hanya boleh memuat data yang memang diperbolehkan untuk publik.

Jika koneksi realtime terputus:

- Wishing Wall tetap dapat digunakan.
- Sistem dapat melakukan pengambilan data ulang secara berkala atau ketika pengguna membuka kembali halaman.
- Status koneksi dapat diinformasikan secara non-intrusif.

### 9.7 Acceptance Criteria

- Guest tidak dapat mengirim ucapan.
- Registered User dapat mengirim ucapan.
- Ucapan baru berstatus pending.
- Ucapan pending tidak muncul pada tampilan publik.
- Hanya ucapan approved yang dapat dipublikasikan.
- Pembaruan realtime tidak wajib untuk fungsi dasar Wishing Wall.
- Kegagalan Reverb tidak menyebabkan seluruh fitur gagal.

---

## 10. New Year Resolutions Interaction

### 10.1 Overview

New Year Resolutions memungkinkan Registered User mencatat dan memantau target pribadi untuk tahun 2027.

Resolusi bersifat private secara default.

### 10.2 Resolution Flow

1. Pengguna membuka halaman Resolutions.
2. Sistem menampilkan daftar resolusi milik pengguna.
3. Pengguna memilih Add Resolution.
4. Pengguna mengisi judul dan informasi tambahan.
5. Pengguna menyimpan resolusi.
6. Sistem menyimpan data.
7. Resolusi muncul pada daftar pribadi.

### 10.3 Available Actions

| Action | Behavior |
|---|---|
| Create | Membuat resolusi baru. |
| View | Melihat detail resolusi. |
| Edit | Mengubah resolusi milik sendiri. |
| Complete | Menandai resolusi selesai. |
| Reopen | Mengembalikan status ke aktif jika diizinkan. |
| Delete | Menghapus resolusi setelah konfirmasi. |

### 10.4 Resolution States

| State | Description |
|---|---|
| Empty | Belum memiliki resolusi. |
| Active | Resolusi sedang dijalankan. |
| Completed | Resolusi telah diselesaikan. |
| Saving | Data sedang disimpan. |
| Error | Operasi gagal. |

### 10.5 Validation and Authorization

- Judul resolusi wajib diisi.
- Panjang input harus sesuai batas backend.
- Pengguna hanya dapat mengakses resolusinya sendiri.
- Setiap operasi harus diperiksa melalui authorization backend.
- Penghapusan membutuhkan konfirmasi.
- Data resolusi tidak boleh ditampilkan pada halaman publik.

### 10.6 Acceptance Criteria

- Registered User dapat membuat resolusi.
- Pengguna dapat mengedit dan menghapus resolusi miliknya.
- Status completed dapat diubah.
- Guest tidak dapat mengakses pengelolaan resolusi.
- Data antar pengguna tetap terisolasi.

---

## 11. Greeting Card Generator Interaction

### 11.1 Overview

Greeting Card Generator memungkinkan Guest maupun Registered User membuat kartu ucapan digital untuk menyambut tahun 2027.

### 11.2 Creation Flow

1. Pengguna membuka Greeting Card Generator.
2. Sistem menampilkan pilihan template.
3. Pengguna memilih template.
4. Sistem menampilkan editor kartu.
5. Pengguna mengisi nama pengirim dan pesan.
6. Preview diperbarui.
7. Pengguna memilih Download atau Share.
8. Sistem memproses hasil kartu.

### 11.3 Editor Controls

| Control | Behavior |
|---|---|
| Template | Memilih desain kartu. |
| Sender Name | Mengatur nama pengirim. |
| Message | Mengubah pesan ucapan. |
| Preview | Menampilkan hasil kartu. |
| Reset | Mengembalikan konten editor ke kondisi awal. |
| Download | Menghasilkan file kartu. |
| Share | Membagikan kartu melalui fitur berbagi yang didukung browser. |

### 11.4 Validation Rules

- Pesan ucapan tidak boleh kosong.
- Nama pengirim dapat bersifat opsional.
- Panjang pesan dibatasi.
- Karakter input ditampilkan sebagai teks, bukan HTML yang dieksekusi.
- Template harus tersedia dan aktif.
- Proses ekspor harus memberikan feedback.

### 11.5 Download Behavior

Sistem menghasilkan file gambar berdasarkan desain kartu.

Jika proses ekspor gagal:

- Sistem menampilkan pesan error.
- Pengguna tetap dapat melihat preview.
- Pengguna dapat mencoba kembali.

### 11.6 Share Behavior

Fitur share menggunakan kemampuan browser yang tersedia.

Jika Web Share API tidak didukung, sistem menyediakan alternatif seperti download atau copy link apabila tersedia.

### 11.7 Acceptance Criteria

- Guest dapat membuat kartu tanpa login.
- Pengguna dapat mengganti template dan pesan.
- Preview mencerminkan perubahan input.
- Download menghasilkan file yang dapat dibuka.
- Share memiliki fallback ketika browser tidak mendukung fitur tersebut.

---

## 12. World Clock Interaction

### 12.1 Overview

World Clock menampilkan waktu pada beberapa kota atau zona waktu untuk membantu pengguna memahami pergantian tahun di berbagai wilayah.

### 12.2 Interaction Flow

1. Pengguna membuka World Clock.
2. Sistem menampilkan daftar kota.
3. Waktu setiap kota diperbarui berdasarkan zona waktunya.
4. Pengguna dapat melihat perbedaan waktu antarkota.
5. Sistem menampilkan informasi kota dan zona waktu.

### 12.3 Interaction Rules

- Waktu menggunakan zona waktu resmi setiap kota.
- Sistem tidak boleh mengasumsikan seluruh wilayah menggunakan UTC offset tetap sepanjang tahun.
- Gunakan database zona waktu IANA.
- Perhitungan waktu dilakukan di sisi frontend berdasarkan waktu referensi yang sesuai.
- Pengguna tidak perlu login untuk mengakses World Clock.

### 12.4 Acceptance Criteria

- Waktu setiap kota sesuai zona waktu.
- Perbedaan waktu dapat dipahami dengan jelas.
- Tampilan tetap responsif pada perangkat mobile.
- Kesalahan pemuatan data tidak memengaruhi countdown utama.

---

## 13. Authentication Interaction

### 13.1 Overview

Autentikasi digunakan untuk mengakses fitur yang membutuhkan identitas pengguna.

Platform tetap menyediakan pengalaman utama bagi Guest.

### 13.2 Registration Flow

1. Pengguna membuka halaman Register.
2. Pengguna mengisi informasi akun.
3. Sistem melakukan validasi.
4. Backend memproses pendaftaran.
5. Jika berhasil, akun dibuat.
6. Sistem memberikan konfirmasi dan mengarahkan pengguna sesuai alur autentikasi.

### 13.3 Login Flow

1. Pengguna membuka halaman Login.
2. Pengguna memasukkan email dan password.
3. Backend memverifikasi kredensial.
4. Jika valid, sesi autentikasi dibuat.
5. Pengguna diarahkan ke halaman yang sesuai.

### 13.4 Logout Flow

1. Pengguna memilih Logout.
2. Sistem mengakhiri sesi.
3. Pengguna diarahkan ke halaman publik.
4. Halaman yang memerlukan autentikasi tidak lagi dapat diakses.

### 13.5 Authentication States

| State | Description |
|---|---|
| Guest | Belum login. |
| Authenticating | Proses login berlangsung. |
| Authenticated | Pengguna berhasil login. |
| Invalid Credentials | Informasi login tidak valid. |
| Session Expired | Sesi pengguna berakhir. |
| Logging Out | Proses logout berlangsung. |

### 13.6 Security Rules

- Password tidak boleh disimpan dalam bentuk plaintext.
- Gunakan mekanisme autentikasi Laravel.
- Terapkan CSRF protection.
- Gunakan session security yang sesuai.
- Batasi percobaan login.
- Pesan kesalahan tidak boleh membocorkan informasi sensitif.
- Hak akses tetap diperiksa pada backend.

### 13.7 Acceptance Criteria

- Guest dapat mengakses fitur publik.
- Pengguna dapat mendaftar dan login.
- Pengguna dapat logout.
- Fitur terbatas tidak dapat diakses tanpa autentikasi.
- Sesi yang kedaluwarsa ditangani dengan benar.

---

## 14. User Profile Interaction

### 14.1 Overview

Profile memungkinkan Registered User melihat dan mengelola informasi akun.

### 14.2 Available Actions

- View Profile.
- Edit Display Name.
- Change Password.
- Update Profile Information.
- Logout.

### 14.3 Interaction Rules

1. Pengguna hanya dapat mengubah profil miliknya sendiri.
2. Sistem memvalidasi seluruh input.
3. Perubahan data harus disimpan melalui backend.
4. Password lama dapat diminta untuk perubahan kredensial sesuai kebijakan keamanan.
5. Perubahan berhasil ditampilkan dengan feedback yang jelas.

### 14.4 Acceptance Criteria

- Pengguna dapat melihat profil.
- Pengguna dapat mengubah informasi yang diizinkan.
- Pengguna tidak dapat mengubah profil pengguna lain.
- Perubahan tersimpan secara konsisten.

---

## 15. Admin Dashboard Interaction

### 15.1 Overview

Admin Dashboard digunakan untuk mengelola konten dan operasional platform.

Halaman ini hanya dapat diakses oleh pengguna dengan role Admin.

### 15.2 Dashboard Overview

Dashboard menampilkan informasi seperti:

- Total pengguna.
- Total ucapan.
- Ucapan pending.
- Ucapan approved.
- Jumlah greeting card template.
- Statistik aktivitas platform.

### 15.3 Wish Moderation Flow

1. Admin membuka halaman moderasi.
2. Sistem menampilkan daftar ucapan pending.
3. Admin membuka detail ucapan.
4. Admin memilih Approve atau Reject.
5. Sistem memproses perubahan status.
6. Sistem menampilkan hasil tindakan.
7. Jika disetujui, ucapan dipublikasikan.
8. Aktivitas moderasi dicatat.

### 15.4 Moderation Actions

| Action | Behavior |
|---|---|
| View | Melihat isi ucapan. |
| Approve | Menyetujui dan memublikasikan ucapan. |
| Reject | Menolak ucapan. |
| Filter | Menyaring ucapan berdasarkan status. |
| Search | Mencari ucapan berdasarkan kriteria yang diizinkan. |

### 15.5 Template Management

Admin dapat:

- Menambahkan template.
- Mengubah informasi template.
- Mengaktifkan atau menonaktifkan template.
- Menghapus template sesuai aturan relasi data.

### 15.6 Authorization Rules

- Hanya Admin yang dapat membuka dashboard.
- Setiap tindakan administratif harus diverifikasi backend.
- Perubahan status ucapan dicatat dalam moderation log.
- Tindakan destruktif memerlukan konfirmasi.
- Data sensitif tidak boleh ditampilkan tanpa kebutuhan operasional.

### 15.7 Acceptance Criteria

- Guest dan Registered User tidak dapat mengakses dashboard admin.
- Admin dapat memoderasi ucapan.
- Ucapan approved dapat dipublikasikan.
- Aktivitas moderasi tercatat.
- Admin dapat mengelola template greeting card.

---

## 16. Realtime Interaction

### 16.1 Overview

Laravel Reverb digunakan untuk mendukung pembaruan realtime pada fitur yang membutuhkan informasi terbaru, terutama Wishing Wall.

Countdown tidak menggunakan broadcasting setiap detik.

### 16.2 Realtime Flow

1. Frontend membuat koneksi ke Reverb.
2. Sistem melakukan autentikasi channel jika diperlukan.
3. Backend mengirim event ketika terjadi perubahan yang relevan.
4. Frontend menerima event.
5. Antarmuka memperbarui informasi.

### 16.3 Event Design

Event yang direncanakan:

| Event | Purpose |
|---|---|
| WishApproved | Memberi tahu klien bahwa ucapan baru telah disetujui dan dipublikasikan. |

Nama event merupakan rancangan awal dan dapat disesuaikan dengan implementasi Laravel.

### 16.4 Connection States

| State | Behavior |
|---|---|
| Connecting | Koneksi sedang dibuat. |
| Connected | Koneksi aktif. |
| Disconnected | Koneksi terputus. |
| Reconnecting | Sistem mencoba menyambungkan ulang. |
| Failed | Koneksi gagal setelah upaya yang ditentukan. |

### 16.5 Fallback Behavior

Jika realtime gagal:

- Halaman tidak boleh mengalami crash.
- Data yang sudah dimuat tetap ditampilkan.
- Sistem dapat melakukan refresh data melalui HTTP.
- Pengguna tetap dapat menggunakan fitur dasar.
- Status koneksi dapat diinformasikan secara non-intrusif.

### 16.6 Acceptance Criteria

- Wishing Wall menerima pembaruan setelah ucapan disetujui.
- Event tidak memuat informasi pribadi.
- Kegagalan Reverb tidak menghilangkan fungsi dasar.
- Countdown tidak bergantung pada Reverb.

---

## 17. Error Handling and Recovery

### 17.1 General Error States

| Error | Expected Behavior |
|---|---|
| Network Error | Menampilkan informasi koneksi bermasalah dan opsi mencoba kembali. |
| Server Error | Menampilkan pesan umum tanpa membocorkan detail teknis. |
| Validation Error | Menampilkan pesan pada field terkait. |
| Unauthorized | Meminta pengguna login. |
| Forbidden | Menampilkan informasi bahwa akses tidak diizinkan. |
| Not Found | Menampilkan halaman atau informasi data tidak ditemukan. |
| Rate Limited | Memberi tahu pengguna untuk mencoba kembali nanti. |
| Realtime Failure | Menggunakan fallback HTTP. |
| Audio Failure | Mempertahankan fungsi halaman lainnya. |
| Export Failure | Mempertahankan preview dan menyediakan opsi mencoba kembali. |

### 17.2 Recovery Principles

1. Kesalahan tidak boleh menyebabkan seluruh aplikasi berhenti.
2. Pengguna harus mendapatkan penjelasan yang dapat dipahami.
3. Tindakan yang gagal harus dapat dicoba kembali jika aman.
4. Sistem harus mencegah pengiriman data ganda.
5. Data yang belum tersimpan tidak boleh dianggap berhasil disimpan.
6. Informasi teknis sensitif hanya dicatat pada log internal.

### 17.3 Retry Behavior

Retry digunakan pada operasi yang aman untuk diulang.

Untuk operasi penyimpanan:

- Tombol submit dinonaktifkan selama request berlangsung.
- Sistem menangani pengiriman berulang.
- Operasi yang tidak idempotent tidak boleh diulang secara otomatis tanpa mekanisme pencegahan duplikasi.

---

## 18. Accessibility Interaction

Semua interaksi harus memperhatikan aksesibilitas.

### 18.1 Keyboard Support

- Navigasi dapat digunakan dengan keyboard.
- Elemen interaktif memiliki focus indicator.
- Modal mengelola fokus dengan benar.
- Tidak ada keyboard trap yang tidak disengaja.
- Escape dapat digunakan untuk menutup dialog yang dapat dibatalkan.

### 18.2 Screen Reader Support

- Tombol memiliki nama aksesibel.
- Form memiliki label.
- Pesan kesalahan dikaitkan dengan field terkait.
- Perubahan status penting dapat diumumkan melalui live region.
- Countdown tidak perlu diumumkan setiap detik karena dapat mengganggu pengguna screen reader.
- Pesan Happy New Year 2027 diumumkan ketika celebration mode aktif.

### 18.3 Reduced Motion

Jika perangkat mengaktifkan `prefers-reduced-motion`:

- Animasi fireworks dikurangi atau dinonaktifkan.
- Animasi transisi dibuat lebih sederhana.
- Efek flashing dihindari.
- Informasi utama tetap ditampilkan.
- Fungsi interaktif tetap dapat digunakan.

### 18.4 Touch Interaction

- Target sentuh memiliki ukuran yang nyaman.
- Kontrol tidak saling bertumpuk.
- Area canvas dapat menerima touch.
- Penggunaan canvas tidak mengganggu navigasi mobile.

---

## 19. Interaction Performance Requirements

| Area | Requirement |
|---|---|
| Countdown | Pembaruan lokal tanpa request per detik. |
| Fireworks | Menggunakan requestAnimationFrame dan pembatasan partikel. |
| Audio | Tidak memblokir rendering halaman utama. |
| Wishing Wall | Data dimuat secara efisien dan mendukung pagination jika diperlukan. |
| Realtime | Koneksi tidak menjadi syarat penggunaan fitur dasar. |
| Greeting Card | Proses ekspor tidak boleh membekukan seluruh antarmuka. |
| World Clock | Perhitungan waktu dilakukan secara efisien. |
| Mobile | Interaksi tetap nyaman pada layar kecil. |

---

## 20. Interaction Testing Strategy

Pengujian dilakukan berdasarkan fitur, role, state, dan kondisi kegagalan.

### 20.1 Countdown Testing

- [ ] Countdown menunjukkan waktu yang benar.
- [ ] Sinkronisasi waktu server berhasil.
- [ ] Sinkronisasi ulang berjalan ketika diperlukan.
- [ ] Countdown tidak bernilai negatif.
- [ ] Status celebration aktif pada target waktu.
- [ ] Pengunjung yang datang terlambat langsung melihat celebration mode.

### 20.2 Fireworks Testing

- [ ] Klik menghasilkan fireworks.
- [ ] Touch menghasilkan fireworks.
- [ ] Auto-fireworks dapat diaktifkan dan dinonaktifkan.
- [ ] Intensitas dapat diubah.
- [ ] Animasi dapat dihentikan dan dilanjutkan.
- [ ] Batas partikel diterapkan.
- [ ] Reduced motion dihormati.

### 20.3 Music Testing

- [ ] Audio tidak autoplay.
- [ ] Play berfungsi setelah interaksi pengguna.
- [ ] Pause dan Resume berfungsi.
- [ ] Volume dapat diubah.
- [ ] Audio error ditangani.

### 20.4 Wishing Wall Testing

- [ ] Guest tidak dapat mengirim ucapan.
- [ ] Registered User dapat mengirim ucapan.
- [ ] Ucapan masuk ke status pending.
- [ ] Ucapan pending tidak ditampilkan publik.
- [ ] Admin dapat menyetujui ucapan.
- [ ] Ucapan approved muncul pada Wishing Wall.
- [ ] Realtime failure tidak mengganggu fungsi dasar.

### 20.5 Resolutions Testing

- [ ] Guest tidak dapat mengakses pengelolaan resolusi.
- [ ] Registered User dapat membuat resolusi.
- [ ] Pengguna dapat mengedit resolusinya.
- [ ] Pengguna dapat menghapus resolusinya.
- [ ] Data pengguna lain tidak dapat diakses.

### 20.6 Greeting Card Testing

- [ ] Guest dapat membuka generator.
- [ ] Template dapat dipilih.
- [ ] Pesan dapat diedit.
- [ ] Preview diperbarui.
- [ ] Download menghasilkan file.
- [ ] Share memiliki fallback.

### 20.7 Authentication and Admin Testing

- [ ] Register berfungsi.
- [ ] Login berfungsi.
- [ ] Logout berfungsi.
- [ ] Guest tidak dapat mengakses halaman terbatas.
- [ ] Registered User tidak dapat mengakses dashboard admin.
- [ ] Admin dapat melakukan moderasi.
- [ ] Tindakan administratif tercatat.

### 20.8 Responsive Testing

Pengujian dilakukan pada ukuran viewport:

| Device Category | Target Width |
|---|---:|
| Small Mobile | 360px |
| Standard Mobile | 390px |
| Tablet | 768px |
| Laptop | 1024px |
| Desktop | 1440px |

---

## 21. Implementation Guidelines

### 21.1 Frontend

Teknologi frontend:

- Blade Templates.
- Tailwind CSS.
- JavaScript.
- Vite.
- HTML5 Canvas.

Frontend bertanggung jawab atas:

- Interaksi pengguna.
- Pengelolaan state tampilan.
- Validasi awal.
- Countdown lokal.
- Animasi fireworks.
- Kontrol audio.
- Preview greeting card.
- Konsumsi event realtime.

### 21.2 Backend

Teknologi backend:

- Laravel.
- MySQL.
- Laravel Broadcasting.
- Laravel Reverb.
- Laravel Queue.

Backend bertanggung jawab atas:

- Autentikasi.
- Authorization.
- Validasi final.
- Penyimpanan data.
- Moderasi ucapan.
- Pengelolaan resolusi.
- Pengelolaan template.
- Penyediaan waktu referensi.
- Publikasi event realtime.

### 21.3 Separation of Responsibilities

| Component | Responsibility |
|---|---|
| Countdown JavaScript | Menghitung waktu tersisa secara lokal. |
| Time Endpoint | Menyediakan referensi waktu server. |
| Canvas Renderer | Mengelola animasi fireworks. |
| Audio Controller | Mengelola pemutaran audio. |
| Laravel Controllers | Menangani request dan response. |
| Laravel Policies | Mengelola hak akses. |
| Database | Menyimpan data aplikasi. |
| Laravel Reverb | Menyampaikan pembaruan realtime. |
| Queue Worker | Memproses pekerjaan asynchronous. |

### 21.4 Security Guidelines

- Semua input divalidasi di backend.
- Gunakan CSRF protection.
- Hindari raw HTML dari input pengguna.
- Terapkan authorization pada setiap operasi data.
- Gunakan rate limiting.
- Lindungi data pribadi.
- Gunakan HTTPS pada production.
- Jangan menyimpan kredensial atau secret di repository.
- Batasi informasi yang dikirim melalui event realtime.

---

## 22. Priority and Scope

Implementasi interaksi mengikuti prioritas produk.

| Priority | Features |
|---|---|
| P0 | Countdown, Fireworks, Music, Midnight Celebration, Authentication dasar, Wishing Wall dasar, Admin Moderation dasar. |
| P1 | Resolutions, Realtime Wishing Wall, Profile, Greeting Card Generator, Admin Statistics. |
| P2 | World Clock, riwayat perayaan, pengembangan template lanjutan. |

### 22.1 Launch Strategy

P0 harus menjadi fokus utama sebelum peluncuran.

P1 dan P2 dapat dikembangkan bertahap tanpa mengganggu stabilitas pengalaman utama.

Jika realtime belum stabil di lingkungan production, Wishing Wall tetap harus berfungsi menggunakan HTTP.

---

## 23. Out of Scope

Hal-hal berikut belum menjadi bagian dari baseline interaksi versi 1.0:

- Video call atau live streaming.
- Chat pribadi antar pengguna.
- Sistem pertemanan.
- Integrasi pembayaran.
- Marketplace template.
- Sistem notifikasi mobile native.
- Sinkronisasi kalender eksternal.
- Gamification kompleks.
- Artificial intelligence untuk membuat ucapan otomatis.

Fitur tambahan dapat dipertimbangkan melalui revisi PRD.

---

## 24. Document Maintenance

Dokumen ini harus diperbarui apabila terdapat perubahan pada:

- Alur pengguna.
- Perilaku fitur.
- Hak akses.
- Teknologi interaksi.
- State dan error handling.
- Prioritas implementasi.
- Acceptance criteria.

Setiap perubahan harus konsisten dengan `PRD.md`, `TECHNICAL-DECISIONS.md`, `UX-SPEC.md`, dan `DESIGN-SYS.md`.

---

## 25. Final Notes

`INTERACTION.md` menjadi acuan perilaku interaksi New Year 2027 Experience.

Fokus implementasi adalah menghadirkan pengalaman perayaan yang interaktif, responsif, aman, aksesibel, dan dapat diandalkan.

Prinsip utama:

**Celebrate Every Second — setiap detik harus terasa bermakna, tanpa mengorbankan kenyamanan dan kendali pengguna.**

**End of Document**