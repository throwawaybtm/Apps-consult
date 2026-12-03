# Panduan Penggunaan (SOP) SI-TARI DISKUM

Sistem Informasi Tamu & Rapat Internal · Dinas Koperasi dan Usaha Mikro Kota Batam · versi aplikasi 3 Desember 2026

> Untuk petugas front office, PIC, admin bidang dan pengelola aplikasi. Ini panduan pemakaian, bukan peraturan resmi Dinas. Semua nama dan data pada gambar adalah **fiktif**.

## 1. Apa itu SI-TARI

SI-TARI adalah aplikasi web untuk:

- mencatat tamu **Tamu Luar Daerah (TLD)** dan **Tamu Dalam Daerah (TDD)** dalam satu Buku Tamu;
- mengurus kunjungan TLD dari konfirmasi sampai arsip;
- menjadwalkan rapat, mencatat presensi lewat QR, dan membuat E-Notula;
- mengunduh laporan bulanan tamu dan rapat.

Data disimpan di Google Sheets. Dokumen dan foto disimpan di Google Drive.

## 2. Cara membuka

| Yang dibuka | Tautan | Untuk siapa |
|---|---|---|
| Aplikasi Admin | [tautan Admin] | Petugas saja |
| Formulir TLD | [tautan formulir TLD] | Rombongan luar daerah |
| Formulir TDD | [tautan formulir TDD] | Tamu yang datang |
| Presensi rapat | QR dari aplikasi Admin | Peserta rapat |

1. Buka tautan di Chrome atau Edge versi baru.
2. Pastikan hanya **satu akun Google** yang login di browser itu. Cara lain: buka di jendela **Private / Incognito**.
3. Aplikasi Admin tidak meminta login. Perlakukan tautannya seperti **kunci ruangan**.
4. Untuk pratinjau dokumen, izinkan cookie Google. Bila muncul tulisan "Izinkan Google Drive mengakses cookie yang diperlukan", tekan **Izinkan cookie**.

Menu Admin: **Dashboard**, **Buku Tamu**, **Jadwal Rapat**, **Lainnya**. Di ponsel, menu ada di bagian bawah layar. Setelah halaman dimuat ulang, tab terakhir tetap terbuka.

![Dashboard](img/dashboard.jpg)

Dashboard menampilkan **Tamu Hari Ini**, **Tipe Kedatangan**, **Rapat Hari Ini**, **Kendali SPPD** dan **Kunjungan Tamu Terbaru**. Data tamu baru tampil setelah halaman **dimuat ulang**.

## 3. Mencatat Tamu Dalam Daerah (TDD)

### 3.1 Dari sisi tamu

1. Pindai **QR Formulir Tamu** di meja depan, atau gunakan komputer front office.
2. Isi **Nama Ketua Rombongan**, **Total Orang**, **Daftar Anggota Rombongan** (satu nama per baris).
3. Isi **WhatsApp Narahubung**. Isi instansi dan alamat bila ada.
4. Centang **Bidang Tujuan**. Nama PIC tampil di bawah nama bidang.
5. Isi **Agenda**, lalu tekan **Kirim Pendaftaran Kunjungan**.
6. Tunggu tulisan **Pendaftaran Berhasil!**. Waktu kedatangan tercatat otomatis.

![Formulir TDD](img/tdd-form.jpg)

### 3.2 Dari sisi petugas

1. Bila membantu tamu mengisi, buka **Buku Tamu**, tekan **Form Tamu Dalam Daerah**.
2. Muat ulang halaman, lalu cari kunjungan di Buku Tamu. Statusnya **Non-SPPD**.
3. Tekan **EDIT** untuk melihat data.
4. Tambah foto dengan **Unggah Foto** atau **Ambil Gambar** (tombol kamera muncul di ponsel dan tablet). Batas: 1–5 foto per unggahan, 5 MB per foto, 10 MB per unggahan, 10 foto per kunjungan.
5. Foto yang salah: tekan tanda **×**. Filenya dipindahkan ke Trash Google Drive.

## 4. Mencatat Tamu Luar Daerah (TLD)

### 4.1 Dari sisi tamu

1. Buka [tautan formulir TLD] atau pindai QR Tamu Luar Daerah.
2. Isi **Nama Instansi Asal**, **Alamat Instansi**, **Nama Ketua Rombongan**, **Jumlah Orang** dan **Daftar Anggota Rombongan**.
3. Isi **WhatsApp Narahubung** (contoh format: 08…, 628… atau +628…).
4. Isi **Agenda**, **Tanggal Kunjungan** dan **Jam Kunjungan**.
5. Unggah **Surat Permohonan Kunjungan** dan **Surat Tugas Rombongan**. Keduanya wajib. Tiap kolom boleh sampai **5 file**, tiap file maksimal **5 MB**, PDF atau foto.
6. Tekan **Kirim Pendaftaran Kunjungan**. Catat **Kode Kunjungan** (TLD-…).

![Formulir TLD](img/tld-form.jpg)

### 4.2 Dari sisi petugas

1. Buka **Buku Tamu**. Permohonan baru berstatus **Menunggu Konfirmasi**.
2. Cari dengan kotak kata kunci (beberapa kata dipisah koma) atau filter tanggal.
3. Tekan **EDIT** untuk membuka **Pengelolaan Kunjungan**.

![Buku Tamu](img/buku-tamu.jpg)

## 5. Alur kunjungan TLD sampai selesai

| Tahap (tab) | Yang dilakukan | Status setelahnya |
|---|---|---|
| KONFIRMASI | Periksa data dan surat, pilih bidang | Menunggu Konfirmasi |
| DISPOSISI | Unggah lembar disposisi | Sudah Disposisi |
| NOTIFIKASI | Notifikasi PIC, pesan ruangan | Menunggu Kedatangan |
| KEDATANGAN | Cek kehadiran, validasi | Kelola SPPD |
| SPPD | Foto kegiatan dan catatan | Selesai |
| SELESAI | Lihat dan unduh arsip | Selesai |

Tab berikutnya terbuka setelah tahap sebelumnya selesai.

### 5.1 KONFIRMASI

1. Periksa data rombongan dan kedua surat.
2. Tekan **Pilih Bidang Tujuan**, centang satu atau lebih bidang, tekan **Simpan Bidang Tujuan**.
3. Bila tanggal atau jam berubah, tekan **Ganti Jadwal**, lalu **Simpan Perubahan Jadwal**.
4. Tombol **Kirim Notifikasi Narahubung** mengirim WhatsApp ke narahubung tamu berisi kepastian jadwal, lokasi dan pejabat penerima.
5. Tekan **KONFIRMASI**. Tombol berubah menjadi **Dikonfirmasi**. Status masih **Menunggu Konfirmasi** sampai disposisi disimpan.

![Tab KONFIRMASI](img/visit-konfirmasi-crop.jpg)

### 5.2 DISPOSISI

1. Proses disposisi di luar aplikasi seperti biasa.
2. Pindai atau foto lembar disposisi (maksimal 5 MB).
3. Pilih file, lalu tekan **SUDAH DISPOSISI**. Status menjadi **Sudah Disposisi**.

### 5.3 NOTIFIKASI dan ruangan

1. Tekan **Kirim Notifikasi**. Setiap PIC penerima tamu mendapat pesan WhatsApp berisi instansi, nomor surat, agenda, waktu dan narahubung tamu.
2. Pastikan status setiap PIC **Dikirim**. Bila muncul pesan gagal, periksa nomor PIC lalu ulangi; bila tetap gagal, hubungi langsung.
3. Pilih **Ruangan**, **Tanggal Kegiatan**, **Jam Mulai** dan **Jam Selesai**.
4. Tekan **Simpan Jadwal Kunjungan**. Status menjadi **Menunggu Kedatangan**. Agenda muncul di **Jadwal Rapat**.

### 5.4 KEDATANGAN

1. Saat rombongan tiba, buka **Jadwal Rapat**, tekan **Presensi QR** pada agenda kunjungan.
2. Anggota rombongan memindai QR, memilih **Tamu Luar Daerah**, lalu memilih namanya.
3. Bila tidak bisa memindai, tekan **Presensi** pada agenda, lalu **Presensi Manual**, pilih nama yang hadir dan tekan **Simpan Presensi**.
4. Buka tab **KEDATANGAN**, tekan **Muat Ulang Presensi**, periksa status **Hadir / Belum hadir**.
5. Setelah **jam selesai** kunjungan lewat, tekan **VALIDASI**. Status menjadi **Kelola SPPD**. Daftar hadir tidak bisa diubah lagi.

![Tab KEDATANGAN](img/visit-kedatangan-crop.jpg)

### 5.5 SPPD dan SELESAI

1. Di tab **SPPD**, pilih **Foto Kegiatan** (maksimal 5 MB), tekan **Simpan Dokumen Bukti**.
2. Tulis **Catatan** (wajib, maksimal 300 karakter).
3. Tekan **Siap untuk ditandatangani & Selesai**. Daftar hadir PDF dibuat otomatis. Status **Selesai** dan data hanya bisa dibaca.
4. Tanda tangan dilakukan pada dokumen cetak, di luar aplikasi.
5. Di tab **SELESAI**, gunakan **View**, **Download**, atau **Unduh Arsip Kunjungan** (semua dokumen dalam satu PDF).

![Tab SELESAI](img/visit-selesai-crop.jpg)

### 5.6 Membatalkan dan memulihkan

1. Di jendela kunjungan, tekan **Batalkan Kunjungan** dan setujui. Jadwal ruangan dibebaskan. Status **Dibatalkan**.
2. TLD hanya bisa dibatalkan sebelum tamu tiba dan sebelum ada presensi. TDD tidak bisa dibatalkan bila sudah ada foto atau presensi.
3. Untuk mengembalikan, buka kunjungan itu dan tekan **Pulihkan**.

## 6. PIC dan disposisi

- **PIC** (penerima tamu) mengikuti **Bidang Tujuan**. Pilih bidangnya; nama PIC terisi sendiri.
- Daftar PIC diatur di sheet **Master_PIC** (bagian 10).
- Disposisi pimpinan tetap dibuat di luar aplikasi. Aplikasi menyimpan salinannya.

## 7. Kendali SPPD

- Kartu **Kendali SPPD** di Dashboard menunjukkan jumlah yang masih terkunci dan yang **Sah & Terverifikasi**.
- Bukti dilengkapi lewat jendela kunjungan, tab **SPPD** (bagian 5.5). Aplikasi tidak membuat tanda tangan digital.

## 8. Rapat

### 8.1 Membuat rapat

1. Buka **Jadwal Rapat**. **Kalender Agenda** membantu melihat tanggal yang sudah terisi.
2. Tekan **Jadwalkan Rapat**.
3. Isi judul, ruangan, tanggal, jam mulai dan selesai, **Bidang Penyelenggara**, **Pimpinan Rapat** dan agenda.
4. Simpan. Bila ruangan sudah dipakai pada jam itu, muncul "Ruangan sudah digunakan pada jadwal tersebut."

![Jadwal Rapat](img/jadwal-rapat.jpg)

Status rapat: **Terjadwal**, **Berlangsung**, **Menunggu Foto**, **Menunggu E-notula**, **Selesai**, **Ditunda**, **Terkunci**.

### 8.2 Mengubah, menunda, mengunci, membatalkan

Tekan **Edit Rapat**, lalu:

| Keperluan | Tombol | Akibat |
|---|---|---|
| Ubah data | ubah isian, **Simpan Perubahan** | Data diperbarui |
| Tunda | **Tunda Rapat** | Status **Ditunda**, ruangan dilepas, presensi tertutup |
| Jadwal baru | **Jadwalkan Ulang**, **Simpan Jadwal Baru** | Kembali **Terjadwal**, riwayat jadwal disimpan |
| Kunci | **Konfirmasi – Kunci** | Data, foto dan E-notula hanya bisa dibaca. Tidak bisa dibuka lagi |
| Batalkan | **Batalkan Rapat** | Hilang dari jadwal aktif, ruangan dilepas |

### 8.3 Presensi QR

1. Pada hari rapat, tekan **Presensi QR**. Tampilkan di layar.
2. Peserta memindai dengan kamera ponsel.
3. Peserta memilih kategori: **Internal Diskum** (pilih bidang dan nama; NIP dan jabatan tampil otomatis), **Internal Pemko Batam** (pilih OPD), atau **Tamu Luar Daerah**.
4. Peserta menekan **Simpan Kehadiran Presensi Digital**.
5. Lihat daftar dengan tombol **Presensi** pada agenda.
6. Petugas dapat mencatat susulan lewat **Isi presensi** (jam kehadiran diisi sendiri).

Presensi dibuka mulai pukul **00.00 WIB** pada tanggal rapat, sampai rapat selesai atau dikunci. Satu nama hanya tercatat sekali.

![Presensi dari ponsel](img/m-presensi.jpg){phone}

### 8.4 Foto rapat

1. Tekan **Edit Rapat**.
2. Pada **Foto Rapat Internal**, tekan **Unggah Foto** atau **Ambil Gambar**.
3. Batas: 1–5 foto per unggahan, 5 MB per foto, 10 MB per unggahan, 10 foto per rapat.
4. Foto yang salah: tekan **×**. Filenya masuk Trash Drive.

### 8.5 E-Notula

1. Unggah minimal **satu foto** rapat internal.
2. Di **Edit Rapat**, tekan **Buat E-Notula**.
3. Lengkapi formulir **Susun E-Notula Resmi**. Data rapat dan peserta terisi dari presensi.
4. Periksa dengan **Unduh Pratinjau PDF**.
5. Tekan **Simpan E-Notula PDF** (A4). Rapat menjadi **Selesai**.
6. Bila notula sudah jadi di luar aplikasi, gunakan **Unggah E-notula**.

![Susun E-Notula](img/e-notula-crop.jpg)

## 9. Laporan bulanan

1. Buka **Lainnya**.
2. **Laporan Tamu Bulanan**: pilih bulan, pilih **Semua**, **TLD** atau **TDD**.
3. **Laporan Rapat Internal**: pilih bulan, bidang dan ruangan.
4. Tekan **PDF** atau **Gambar (PNG)**. Laporan panjang menjadi beberapa halaman atau gambar.

Di tab yang sama ada **QR Formulir Tamu**: **Lihat QR**, **Buka Form**, dan **Cetak QR** untuk meja depan.

![Lainnya](img/lainnya.jpg)

## 10. Mengelola data master

Hanya untuk **pengelola aplikasi**. Buka spreadsheet database di Google Drive. Jangan mengubah judul kolom. Tunggu sekitar **2 menit**, lalu muat ulang aplikasi.

| Sheet | Isi | Cara mengubah |
|---|---|---|
| **Master_PIC** | ID, Bidang, PIC, No_HP, Aktif | Ganti nama atau nomor. Centang **Aktif** hanya pada satu PIC per bidang. Untuk mengganti orang, ubah baris yang ada atau nonaktifkan yang lama |
| **Master_Pegawai** | NIP, Nama Pegawai, Jabatan, Bidang, Pangkat / Golongan | Tambah atau ubah baris. Pegawai yang pindah: **hapus barisnya** (kolom Status_Aktif belum berpengaruh) |
| **Master_Pegawai**, kolom **Urutan_Pimpinan** dan **Unit_Pimpinan** | Daftar pimpinan rapat | Isi angka urutan (1, 2, 3 …) dan nama unitnya. Kosongkan bila bukan pimpinan |
| **Master_OPD** | Daftar OPD | **Perubahan di sheet tidak tampil di aplikasi.** Daftar OPD tetap di dalam aplikasi; hubungi pengembang |
| **Master_Ruangan** | Ruangan rapat | Aplikasi memakai **4 ruangan tetap**. Ruangan baru, ganti nama atau kapasitas: hubungi pengembang |

## 11. Backup manual

Tidak ada backup otomatis. Lakukan **setiap minggu**.

1. Buka spreadsheet database.
2. Pilih **File > Download > Microsoft Excel (.xlsx)**.
3. Beri nama dengan tanggal, simpan di tempat yang aman dan tertutup.
4. File dan foto di Drive **tidak ikut** di file .xlsx. Unduh folder Drive aplikasi secara berkala.

## 12. Kalau ada masalah

| Gejala | Penyebab | Cara mengatasi |
|---|---|---|
| "Maaf, saat ini tidak dapat membuka file" | Beberapa akun Google login di satu browser | Buka di jendela Private, atau sisakan satu akun |
| Pratinjau dokumen meminta izin cookie | Browser memblokir cookie pihak ketiga | Tekan **Izinkan cookie**, atau **Buka / unduh dokumen** |
| Tamu baru belum terlihat | Layar tidak memuat ulang sendiri | Muat ulang halaman |
| "Data sudah berubah. Muat ulang sebelum menyimpan." | Petugas lain sudah menyimpan | Muat ulang, periksa, simpan lagi |
| "Ukuran setiap dokumen maksimal 5 MB." | File terlalu besar | Kecilkan atau pindai ulang |
| Tombol **VALIDASI** ditolak | Jam kunjungan belum selesai, atau belum ada presensi | Tunggu jam selesai; catat presensi |
| Tidak bisa membuat E-notula | Belum ada foto rapat, atau rapat ditunda atau dikunci | Unggah foto; jadwalkan ulang |
| "Agenda rapat sedang ditunda." | Rapat berstatus Ditunda | **Jadwalkan Ulang** |
| "Presensi dibuka mulai …" | Belum tanggal rapat | Presensi pada hari rapat |
| "Presensi atas nama … sudah tercatat" | Sudah presensi | Tidak perlu diulang |
| QR tidak muncul | Internet putus atau layanan gambar QR tidak bisa diakses | Periksa koneksi, buka ulang |
| WhatsApp tidak terkirim | Nomor salah, perangkat WhatsApp layanan terputus, atau kuota habis | Periksa nomor, ulangi, hubungi pengelola aplikasi; sementara itu kabari lewat telepon |
| File lama tidak bisa dibuka | File lama masih milik akun lama | Minta pengelola memindahkan kepemilikan file |
| Dokumen kosong | Unggahan gagal | Periksa ukuran file, unggah ulang |
| Aplikasi terasa lambat | Batas layanan akun Google gratis | Tunggu sebentar, coba lagi |

## 13. Menjaga tautan dan data pribadi

1. **Siapa pun yang memegang tautan Admin bisa melihat dan mengubah data**: nama, NIP, nomor telepon, surat dan SPPD.
2. Aplikasi **tidak mencatat siapa** yang mengubah data.
3. Bagikan tautan Admin hanya kepada petugas, secara pribadi. Jangan di grup besar, situs, atau poster.
4. **Surat TLD bisa dibuka siapa pun yang punya tautan filenya.** Jangan meneruskan tautan surat.
5. Halaman presensi publik menampilkan **nama, NIP dan jabatan** pegawai bagi siapa pun yang membuka tautan QR.
6. Pengaturan **EVIDENCE_PUBLIC_LINKS** (bawaan: mati). Bila dinyalakan, disposisi, foto kegiatan dan daftar hadir **yang baru** bisa dilihat siapa pun yang punya tautan. Mematikannya tidak menarik berbagi file yang sudah dibagikan.
7. Gambar QR dibuat oleh layanan luar (api.qrserver.com), yang menerima alamat formulir atau presensi.
8. Satu akun Google memiliki semua data. Aktifkan **2-Step Verification** dan jaga data pemulihan akun.
9. Simpan file backup dan unduhan di tempat tertutup.

### Bila tautan Admin bocor (pengelola)

1. Di proyek Apps Script Admin, pilih **Deploy > New deployment** (menghasilkan tautan baru). Samakan pengaturan akses dengan yang lama.
2. Bagikan tautan baru kepada petugas.
3. Di **Deploy > Manage deployments**, arsipkan tautan lama.
4. Ganti tautan di tempat petugas menyimpannya.

## 14. Siapa dihubungi

| Keperluan | Hubungi |
|---|---|
| Pemakaian sehari-hari, data master, backup | [nama pengelola aplikasi] · [kontak] |
| Gangguan aplikasi, perubahan fitur | [nama pengembang] · [kontak] |
| Akun Google pemilik data | [nama penanggung jawab akun] · [kontak] |
