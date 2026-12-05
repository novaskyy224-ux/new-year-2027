# Acceptance Criteria — New Year 2027 Experience

**Project:** New Year 2027 Experience  
**Tagline:** Celebrate Every Second  
**Document:** Acceptance Criteria  
**Version:** 1.0  
**Status:** Initial Acceptance Baseline  
**Target Event:** January 1, 2027, 00:00 WIB  
**Timezone:** Asia/Jakarta

---

## 1. Purpose

Dokumen ini mendefinisikan kriteria penerimaan (acceptance criteria), strategi pengujian, dan Definition of Done untuk New Year 2027 Experience.

Dokumen digunakan sebagai acuan untuk:

- Memastikan fitur berjalan sesuai Product Requirements Document (PRD).
- Memastikan implementasi mengikuti Technical Decisions, UX Specification, Design System, dan Interaction Specification.
- Mengidentifikasi kesalahan sebelum aplikasi dirilis.
- Memastikan pengalaman pengguna tetap baik pada berbagai perangkat dan kondisi jaringan.
- Memastikan aplikasi siap digunakan selama perayaan pergantian tahun.

Sebuah fitur dinyatakan diterima apabila seluruh acceptance criteria yang relevan telah terpenuhi dan tidak memiliki defect kritis yang belum diselesaikan.

## 2. Acceptance Principles

Seluruh proses penerimaan mengikuti prinsip berikut:

1. **Requirement-based:** Pengujian harus mengacu pada kebutuhan yang telah didefinisikan.
2. **User-centered:** Fitur harus dapat digunakan sesuai peran dan kebutuhan pengguna.
3. **Security-first:** Data dan akses pengguna harus terlindungi.
4. **Responsive:** Antarmuka harus berfungsi pada perangkat mobile, tablet, dan desktop.
5. **Accessible:** Interaksi utama harus dapat digunakan dengan keyboard dan memperhatikan kebutuhan aksesibilitas.
6. **Resilient:** Kegagalan layanan pendukung tidak boleh merusak fungsi utama aplikasi.
7. **Event-ready:** Countdown dan perayaan harus bekerja dengan benar pada momen pergantian tahun.

## 3. Acceptance Criteria by Priority

### 3.1 P0 — Must Have

Fitur P0 wajib selesai dan lolos pengujian sebelum rilis awal.

#### AC-P0-01: Countdown

- Countdown menampilkan sisa hari, jam, menit, dan detik menuju 1 Januari 2027 pukul 00.00 WIB.
- Target waktu menggunakan `2027-01-01T00:00:00+07:00`.
- Waktu referensi diperoleh dari server melalui endpoint waktu.
- Browser memperbarui tampilan setiap detik tanpa mengirim request setiap detik.
- Sinkronisasi waktu dilakukan secara berkala dan ketika pengguna kembali membuka tab.
- Perbedaan waktu perangkat pengguna tidak boleh mengubah target waktu perayaan.
- Countdown tidak boleh menampilkan nilai negatif.
- Ketika target tercapai, countdown berpindah ke status perayaan.
- Pengguna yang membuka aplikasi setelah pergantian tahun tetap melihat status perayaan, bukan countdown negatif.

**Pass condition:** Seluruh skenario countdown, sinkronisasi, dan transisi setelah tengah malam berhasil.

#### AC-P0-02: Fireworks

- Canvas fireworks dapat ditampilkan tanpa menutupi kontrol penting.
- Pengguna dapat memicu fireworks melalui klik atau sentuhan.
- Mode otomatis dan manual dapat digunakan.
- Pengguna dapat mengatur intensitas dan warna sesuai kontrol yang tersedia.
- Jumlah partikel dibatasi untuk menghindari penggunaan sumber daya berlebihan.
- Animasi menggunakan `requestAnimationFrame`.
- Animasi dapat dihentikan atau dikurangi ketika tidak diperlukan.
- Preferensi `prefers-reduced-motion` diperhatikan.
- Kegagalan animasi tidak boleh menyebabkan halaman utama berhenti berfungsi.

**Pass condition:** Fireworks berjalan, dapat dikontrol, dan tidak menyebabkan gangguan serius pada interaksi utama.

#### AC-P0-03: Music

- Pengguna dapat memulai dan menghentikan musik.
- Kontrol audio memiliki status yang jelas.
- Volume dapat diatur jika kontrol volume disediakan.
- Musik tidak berjalan otomatis sebelum interaksi pengguna.
- Kegagalan memuat audio menampilkan penanganan error yang sesuai.
- Pengguna tetap dapat menggunakan aplikasi ketika audio tidak tersedia.

**Pass condition:** Seluruh kontrol audio berfungsi dan tidak ada pemutaran otomatis tanpa persetujuan pengguna.

#### AC-P0-04: Midnight Celebration

- Aplikasi mendeteksi ketika waktu target perayaan tercapai.
- Tampilan berubah dari countdown menjadi pengalaman perayaan.
- Transisi tidak menyebabkan halaman harus dimuat ulang secara manual.
- Efek visual dan audio mengikuti preferensi pengguna.
- Pengguna yang membuka aplikasi setelah tengah malam langsung memperoleh tampilan perayaan.
- Fitur tetap berfungsi ketika koneksi real-time tidak tersedia.

**Pass condition:** Transisi perayaan terjadi pada kondisi waktu yang benar dan dapat dipulihkan setelah pengguna terlambat membuka halaman.

#### AC-P0-05: Authentication

- Pengguna dapat melakukan registrasi dengan data yang valid.
- Pengguna dapat login dan logout.
- Data autentikasi divalidasi di backend.
- Password disimpan menggunakan mekanisme hashing yang aman.
- Pengguna yang belum login tidak dapat mengakses fitur khusus akun.
- Pengguna yang sudah login dapat mengakses fitur sesuai perannya.
- Pesan kesalahan tidak membocorkan informasi sensitif.

**Pass condition:** Registrasi, login, logout, dan pembatasan akses berjalan sesuai spesifikasi.

#### AC-P0-06: Wishing Wall

- Pengunjung dapat melihat daftar ucapan yang telah disetujui.
- Pengguna terdaftar dapat mengirim ucapan.
- Ucapan baru memiliki status awal `pending`.
- Ucapan berstatus pending tidak muncul di Wishing Wall publik.
- Ucapan hanya dapat ditampilkan setelah disetujui admin.
- Input ucapan divalidasi di backend.
- Konten pengguna ditampilkan dengan aman untuk mencegah XSS.
- Kondisi kosong dan error ditampilkan dengan baik.

**Pass condition:** Pengiriman, penyimpanan, moderasi, dan penayangan ucapan mengikuti aturan status.

#### AC-P0-07: Admin Moderation

- Admin dapat melihat daftar ucapan yang menunggu moderasi.
- Admin dapat menyetujui ucapan.
- Admin dapat menolak ucapan.
- Admin dapat menghapus ucapan sesuai kewenangannya.
- Perubahan status tercatat secara konsisten.
- Pengguna biasa tidak dapat mengakses halaman moderasi.
- Hanya ucapan yang disetujui yang dapat dipublikasikan.

**Pass condition:** Seluruh tindakan moderasi hanya dapat dilakukan oleh admin yang berwenang.

### 3.2 P1 — Should Have

Fitur P1 dapat dirilis setelah fondasi P0 stabil, sesuai keputusan rilis proyek.

#### AC-P1-01: Resolutions

- Pengguna terdaftar dapat membuat resolusi pribadi.
- Pengguna dapat melihat daftar resolusinya sendiri.
- Pengguna dapat mengubah dan menghapus resolusi miliknya.
- Data resolusi tidak dapat dilihat atau diubah oleh pengguna lain.
- Status penyelesaian dapat diperbarui.
- Validasi diterapkan pada seluruh input.

**Pass condition:** Pengelolaan resolusi berfungsi dan privasi data tetap terjaga.

#### AC-P1-02: Realtime Wishing Wall

- Ucapan yang disetujui dapat disebarkan melalui Laravel Reverb.
- Ucapan pending atau rejected tidak disebarkan ke publik.
- Client dapat menerima pembaruan tanpa memuat ulang halaman.
- Kegagalan koneksi Reverb tidak merusak halaman.
- Pengguna memperoleh mekanisme fallback melalui HTTP.
- Koneksi dapat dipulihkan ketika layanan kembali tersedia.

**Pass condition:** Pembaruan real-time berfungsi dan fallback HTTP tetap berjalan.

#### AC-P1-03: User Profile

- Pengguna dapat melihat informasi profilnya.
- Pengguna dapat memperbarui informasi yang diizinkan.
- Validasi dilakukan di backend.
- Pengguna tidak dapat mengubah data akun pengguna lain.

**Pass condition:** Pengelolaan profil berjalan sesuai hak akses.

#### AC-P1-04: Greeting Card Generator

- Pengguna dapat memilih template kartu ucapan.
- Pengguna dapat memasukkan pesan dan informasi yang diperlukan.
- Preview menampilkan hasil sesuai input.
- Pengguna dapat mengunduh kartu apabila fitur download tersedia.
- Fitur berbagi menggunakan mekanisme yang didukung browser.
- Kegagalan download atau share memiliki fallback yang informatif.

**Pass condition:** Kartu dapat dibuat, dipratinjau, dan diekspor atau dibagikan sesuai kemampuan browser.

#### AC-P1-05: Admin Statistics

- Admin dapat melihat statistik dasar aplikasi.
- Statistik berasal dari data yang tersimpan.
- Data ditampilkan dengan format yang mudah dipahami.
- Pengguna tanpa akses admin tidak dapat membuka halaman statistik.

**Pass condition:** Statistik tampil dengan benar dan aksesnya dibatasi.

### 3.3 P2 — Nice to Have

Fitur P2 dapat dikembangkan setelah kebutuhan utama terpenuhi.

#### AC-P2-01: World Clock

- Pengguna dapat melihat waktu di beberapa zona waktu.
- Zona waktu menggunakan identifier IANA.
- Perbedaan waktu dan pergantian tanggal ditampilkan dengan benar.
- Tampilan tetap responsif.

#### AC-P2-02: Celebration History

- Pengguna dapat melihat informasi atau dokumentasi perayaan sebelumnya jika tersedia.
- Konten ditampilkan secara konsisten.
- Kondisi ketika belum tersedia data ditangani dengan baik.

#### AC-P2-03: Advanced Templates

- Pengguna dapat memilih variasi template tambahan.
- Preview sesuai dengan template yang dipilih.
- Template tetap mengikuti Design System.
- Penambahan template tidak mengganggu template yang sudah tersedia.

**Pass condition P2:** Fitur berjalan sesuai spesifikasi dan tidak menurunkan stabilitas fitur P0 maupun P1.

## 4. Functional Testing

Pengujian fungsional memastikan setiap fitur menghasilkan perilaku sesuai kebutuhan.

| ID | Test Scenario | Expected Result |
|---|---|---|
| FT-01 | Membuka halaman utama | Halaman utama tampil tanpa error kritis |
| FT-02 | Mengakses endpoint waktu | Server mengembalikan waktu yang valid |
| FT-03 | Menunggu perubahan countdown | Angka diperbarui setiap detik |
| FT-04 | Mengubah jam perangkat | Countdown tetap mengacu pada waktu server |
| FT-05 | Membuka halaman setelah target waktu | Tampilan langsung masuk mode perayaan |
| FT-06 | Memicu fireworks | Animasi muncul pada posisi interaksi |
| FT-07 | Mengaktifkan mode otomatis | Fireworks berjalan sesuai konfigurasi |
| FT-08 | Menonaktifkan animasi | Animasi berhenti atau dikurangi |
| FT-09 | Memulai musik | Audio berjalan setelah interaksi pengguna |
| FT-10 | Menghentikan musik | Audio berhenti |
| FT-11 | Mengirim form registrasi | Akun dibuat ketika data valid |
| FT-12 | Login dengan data valid | Pengguna masuk ke aplikasi |
| FT-13 | Login dengan data salah | Sistem menampilkan error yang sesuai |
| FT-14 | Mengirim ucapan | Ucapan tersimpan sebagai pending |
| FT-15 | Melihat ucapan pending sebagai guest | Ucapan tidak ditampilkan |
| FT-16 | Admin menyetujui ucapan | Ucapan berubah menjadi approved |
| FT-17 | Membuka Wishing Wall | Ucapan approved dapat ditampilkan |
| FT-18 | Mengakses fitur admin sebagai guest | Akses ditolak |
| FT-19 | Membuka halaman dengan data kosong | Empty state ditampilkan |
| FT-20 | Mengalami kegagalan jaringan | Pesan error dan mekanisme pemulihan tersedia |

Pengujian fitur P1 dan P2 dilakukan berdasarkan prioritas implementasinya.

## 5. Authentication and Authorization Testing

| ID | Test Scenario | Expected Result |
|---|---|---|
| AUTH-01 | Guest membuka halaman publik | Akses diizinkan |
| AUTH-02 | Guest mengirim ucapan | Akses ditolak |
| AUTH-03 | User mengirim ucapan | Akses diizinkan |
| AUTH-04 | User membuka halaman admin | Akses ditolak |
| AUTH-05 | Admin membuka halaman moderasi | Akses diizinkan |
| AUTH-06 | User mengubah data milik user lain | Akses ditolak |
| AUTH-07 | User logout lalu membuka halaman privat | User diminta login kembali |
| AUTH-08 | User mengirim request tanpa otorisasi | Server menolak request |

Seluruh pemeriksaan hak akses harus dilakukan di backend. Menyembunyikan tombol atau menu pada frontend tidak dianggap sebagai mekanisme otorisasi yang memadai.

## 6. Security Testing

Pengujian keamanan minimum meliputi:

### 6.1 Input Validation

- Semua input penting divalidasi di backend.
- Panjang dan format input dibatasi.
- Field wajib tidak boleh kosong.
- Data yang tidak valid ditolak dengan pesan yang sesuai.

### 6.2 XSS Prevention

- Konten ucapan tidak dieksekusi sebagai HTML atau JavaScript berbahaya.
- Output pengguna di-escape sesuai konteks.
- Input tidak dipercaya hanya karena berasal dari pengguna yang sudah login.

### 6.3 CSRF Protection

- Form yang membutuhkan autentikasi menggunakan perlindungan CSRF.
- Request yang melanggar validasi CSRF ditolak.

### 6.4 SQL Injection Prevention

- Query database menggunakan mekanisme parameter binding atau ORM.
- Input pengguna tidak digabungkan secara langsung ke query SQL.

### 6.5 Authentication Security

- Password disimpan menggunakan hashing.
- Informasi kredensial tidak ditampilkan dalam log atau pesan error.
- Session ditangani dengan aman.
- Endpoint autentikasi memiliki pembatasan percobaan yang sesuai.

### 6.6 Authorization Security

- Setiap endpoint privat memeriksa identitas dan hak akses.
- Pengguna tidak dapat mengubah data pengguna lain.
- Endpoint moderasi hanya tersedia bagi admin.

### 6.7 Rate Limiting

- Endpoint yang berpotensi disalahgunakan memiliki pembatasan request.
- Pengiriman ucapan memiliki perlindungan dari spam.
- Endpoint autentikasi memiliki pembatasan percobaan yang sesuai.

**Pass condition:** Tidak ditemukan kerentanan kritis atau tinggi yang belum ditangani pada pengujian keamanan dasar.

## 7. Responsive Testing

Pengujian dilakukan pada ukuran viewport berikut:

| Device Category | Viewport Width | Expected Result |
|---|---:|---|
| Small Mobile | 360px | Konten tetap terbaca dan tidak overflow |
| Standard Mobile | 390px | Layout nyaman digunakan |
| Tablet | 768px | Komponen menyesuaikan lebar layar |
| Laptop | 1024px | Navigasi dan konten tampil proporsional |
| Desktop | 1440px | Layout memanfaatkan ruang secara optimal |

Kriteria penerimaan:

- Tidak ada horizontal overflow yang tidak disengaja.
- Tombol dan kontrol dapat digunakan dengan sentuhan.
- Teks tetap terbaca.
- Navigasi dapat digunakan pada ukuran layar kecil.
- Countdown tidak terpotong.
- Canvas fireworks mengikuti area tampilan yang sesuai.
- Modal dan form tetap dapat digunakan pada mobile.

## 8. Accessibility Testing

Pengujian aksesibilitas mengacu pada prinsip WCAG 2.2 Level AA sejauh relevan dengan cakupan aplikasi.

Kriteria penerimaan:

- Seluruh fungsi utama dapat diakses menggunakan keyboard.
- Focus indicator terlihat jelas.
- Elemen interaktif memiliki nama atau label yang dapat dikenali.
- Form memiliki label yang sesuai.
- Pesan error dapat dikenali dan dikaitkan dengan input terkait.
- Kontras teks dan elemen antarmuka memenuhi kebutuhan keterbacaan.
- Informasi tidak hanya disampaikan melalui warna.
- Animasi memperhatikan `prefers-reduced-motion`.
- Audio memiliki kontrol yang jelas.
- Pengguna tidak dipaksa mendengarkan audio.
- Konten penting tidak bergantung pada animasi saja.

**Pass condition:** Tidak ada hambatan aksesibilitas kritis pada alur utama aplikasi.

## 9. Performance Testing

Pengujian performa dilakukan untuk memastikan aplikasi tetap responsif selama periode penggunaan tinggi.

Kriteria penerimaan:

- Halaman utama dapat dimuat tanpa error JavaScript kritis.
- Asset gambar dan audio dioptimalkan.
- Asset yang tidak diperlukan tidak dimuat secara berlebihan.
- Animasi fireworks memiliki batas partikel.
- Countdown tidak mengirim request HTTP setiap detik.
- Sinkronisasi waktu dilakukan secara berkala.
- Database memiliki indeks yang sesuai untuk query penting.
- Daftar ucapan menggunakan pagination atau mekanisme pembatasan data.
- Proses berat tidak menghambat request HTTP utama.

Target pengukuran awal:

| Metric | Target |
|---|---|
| Largest Contentful Paint (LCP) | ≤ 2.5 detik |
| Interaction to Next Paint (INP) | ≤ 200 ms |
| Cumulative Layout Shift (CLS) | ≤ 0.1 |
| Countdown update | Sekali per detik di sisi browser |
| Countdown network request | Tidak dilakukan setiap detik |

Core Web Vitals diukur menggunakan kondisi pengujian yang konsisten. Hasil pengukuran perlu dicatat bersama perangkat, browser, dan kondisi jaringan yang digunakan.

## 10. Realtime and Fallback Testing

Pengujian ini memastikan fitur real-time tidak menjadi single point of failure.

| ID | Test Scenario | Expected Result |
|---|---|---|
| RT-01 | Reverb aktif | Event dapat diterima client |
| RT-02 | Admin menyetujui ucapan | Event publik hanya membawa ucapan approved |
| RT-03 | Reverb terputus | Halaman utama tetap berfungsi |
| RT-04 | Koneksi Reverb pulih | Client dapat menyambung kembali |
| RT-05 | HTTP fallback digunakan | Data tetap dapat diperbarui |
| RT-06 | Client kehilangan koneksi internet | Status koneksi dapat ditangani dengan baik |

Kriteria tambahan:

- Event tidak boleh membocorkan ucapan pending atau rejected.
- Kegagalan broadcasting tidak boleh membatalkan seluruh pengalaman pengguna.
- Sistem memiliki mekanisme pemulihan ketika koneksi kembali tersedia.
- Fitur inti tetap dapat digunakan tanpa layanan real-time.

## 11. Countdown and New Year Event Testing

Bagian ini merupakan pengujian khusus karena waktu pergantian tahun adalah inti pengalaman aplikasi.

Pengujian dapat dilakukan menggunakan waktu simulasi atau lingkungan pengujian terkontrol. Tidak perlu menunggu hingga waktu perayaan sebenarnya.

| ID | Test Scenario | Expected Result |
|---|---|---|
| NY-01 | Target masih jauh | Countdown menunjukkan sisa waktu |
| NY-02 | Kurang dari satu menit menuju target | Countdown menampilkan detik dengan benar |
| NY-03 | Waktu server mencapai target | Mode perayaan aktif |
| NY-04 | Browser memiliki waktu yang berbeda | Sinkronisasi tetap mengacu pada server |
| NY-05 | Pengguna terlambat membuka aplikasi | Mode perayaan langsung ditampilkan |
| NY-06 | Tab browser tidak aktif | Countdown melakukan sinkronisasi ketika tab aktif kembali |
| NY-07 | Koneksi terputus sementara | Aplikasi menangani kondisi waktu dan koneksi tanpa crash |
| NY-08 | Browser melakukan refresh setelah target | Mode perayaan tetap aktif |

Hal yang wajib diperhatikan:

- Target waktu menggunakan zona waktu `Asia/Jakarta`.
- Tidak ada asumsi bahwa jam perangkat pengguna selalu akurat.
- Countdown tidak boleh menampilkan angka negatif.
- Perubahan status harus idempotent agar tidak memicu perayaan berulang secara tidak terkendali.
- Logika waktu harus dapat diuji tanpa menunggu tanggal 1 Januari 2027.

## 12. Error and Recovery Testing

Aplikasi harus menangani kondisi berikut:

- Gagal memuat data.
- Gagal mengirim form.
- Koneksi internet terputus.
- Endpoint waktu tidak tersedia.
- Reverb tidak tersedia.
- Audio gagal dimuat.
- Browser tidak mendukung fitur tertentu.
- Pengguna kehilangan session.
- Pengguna mengakses halaman tanpa hak akses.

Kriteria penerimaan:

- Pesan error mudah dipahami.
- Data tidak valid tidak disimpan.
- Pengguna memperoleh kesempatan untuk mencoba kembali jika sesuai.
- Error tidak menampilkan stack trace atau informasi sensitif pada production.
- Kegagalan fitur tambahan tidak merusak fitur inti.

## 13. Browser Compatibility Testing

Pengujian minimum dilakukan pada:

- Google Chrome versi modern.
- Microsoft Edge versi modern.
- Mozilla Firefox versi modern.
- Safari versi modern jika perangkat pengujian tersedia.

Kriteria penerimaan:

- Navigasi dan form berjalan normal.
- Countdown berfungsi.
- Canvas fireworks dapat dirender.
- Kontrol audio berfungsi sesuai dukungan browser.
- Layout tetap responsif.
- Tidak terdapat error kritis yang hanya muncul pada browser tertentu.

## 14. Release Readiness Checklist

### 14.1 Product Readiness

- [ ] Seluruh fitur P0 telah selesai.
- [ ] Acceptance criteria P0 telah terpenuhi.
- [ ] Alur guest telah diuji.
- [ ] Alur registered user telah diuji.
- [ ] Alur admin telah diuji.
- [ ] Empty, loading, success, dan error state tersedia.
- [ ] Konten dan navigasi telah diperiksa.

### 14.2 Technical Readiness

- [ ] Aplikasi berjalan pada environment production.
- [ ] Konfigurasi environment telah diperiksa.
- [ ] Database production telah disiapkan.
- [ ] Migration telah berhasil dijalankan.
- [ ] Asset production telah dibangun.
- [ ] HTTPS telah aktif.
- [ ] APP_DEBUG dinonaktifkan pada production.
- [ ] Secret dan credential tidak masuk repository.
- [ ] Backup database telah dipertimbangkan.
- [ ] Log dan mekanisme pemantauan tersedia.

### 14.3 Realtime and Queue Readiness

- [ ] Laravel Reverb telah dikonfigurasi jika digunakan pada production.
- [ ] Queue worker berjalan jika diperlukan.
- [ ] Broadcasting dapat diuji.
- [ ] HTTP fallback tersedia.
- [ ] Kegagalan layanan real-time tidak mengganggu fitur inti.
- [ ] Mekanisme restart atau supervision proses tersedia.

Catatan: Hosting yang tidak mendukung proses persisten mungkin tidak dapat menjalankan Reverb dan queue worker secara langsung. Ketersediaan layanan tersebut harus diverifikasi sebelum memilih hosting production.

### 14.4 Event Readiness

- [ ] Target countdown sudah benar.
- [ ] Zona waktu `Asia/Jakarta` telah diverifikasi.
- [ ] Sinkronisasi waktu server telah diuji.
- [ ] Skenario sebelum tengah malam telah diuji.
- [ ] Skenario tepat pada target telah diuji.
- [ ] Skenario setelah tengah malam telah diuji.
- [ ] Pengguna terlambat membuka aplikasi telah diuji.
- [ ] Mode perayaan tidak bergantung pada koneksi Reverb.

### 14.5 Quality Readiness

- [ ] Pengujian fungsional selesai.
- [ ] Pengujian autentikasi dan otorisasi selesai.
- [ ] Pengujian keamanan dasar selesai.
- [ ] Pengujian responsive selesai.
- [ ] Pengujian aksesibilitas selesai.
- [ ] Pengujian performa selesai.
- [ ] Tidak ada defect kritis yang belum diselesaikan.
- [ ] Dokumentasi teknis telah diperbarui.

## 15. Definition of Done (DoD)

Sebuah fitur dianggap selesai apabila:

1. Implementasi sesuai dengan PRD dan dokumen spesifikasi terkait.
2. Seluruh acceptance criteria fitur telah terpenuhi.
3. Validasi frontend dan backend tersedia sesuai kebutuhan.
4. Authorization telah diterapkan pada endpoint yang membutuhkan pembatasan akses.
5. Error dan empty state telah ditangani.
6. Tampilan responsif pada ukuran layar yang ditargetkan.
7. Aksesibilitas dasar telah diperiksa.
8. Tidak terdapat error kritis pada pengujian.
9. Perubahan telah diuji pada environment pengembangan.
10. Dokumentasi diperbarui apabila terdapat perubahan perilaku atau keputusan teknis.
11. Perubahan telah disimpan melalui Git dengan commit yang jelas.

## 16. Defect Severity

| Severity | Description | Release Decision |
|---|---|---|
| Critical | Aplikasi tidak dapat digunakan atau terdapat risiko keamanan serius | Tidak boleh dirilis |
| High | Fitur utama gagal atau data penting berisiko | Tidak boleh dirilis sebelum diperbaiki |
| Medium | Fitur tertentu terganggu tetapi tersedia workaround | Dievaluasi sebelum rilis |
| Low | Masalah minor pada tampilan atau interaksi | Dapat dijadwalkan untuk perbaikan berikutnya |

## 17. Testing Evidence

Setiap pengujian sebaiknya memiliki bukti berupa:

- Test ID.
- Nama skenario pengujian.
- Environment pengujian.
- Browser dan perangkat.
- Langkah pengujian.
- Expected result.
- Actual result.
- Status: Pass, Fail, atau Blocked.
- Screenshot atau rekaman jika diperlukan.
- Catatan defect dan tindakan perbaikan.

Hasil pengujian dapat disimpan pada dokumen terpisah, misalnya:

`docs/TEST-REPORT.md`

Dokumen tersebut dapat dibuat ketika implementasi fitur sudah berjalan dan pengujian mulai dilakukan.

## 18. Document Maintenance

Dokumen ini merupakan baseline penerimaan awal proyek.

Perubahan harus dilakukan apabila:

- Terdapat perubahan prioritas fitur.
- Acceptance criteria berubah.
- Terdapat perubahan arsitektur atau keputusan teknis.
- Hasil validasi pengguna menghasilkan kebutuhan baru.
- Ditemukan risiko atau kondisi pengujian baru.

Setiap perubahan penting harus konsisten dengan PRD, Technical Decisions, UX Specification, Design System, dan Interaction Specification.

---

**End of Document**