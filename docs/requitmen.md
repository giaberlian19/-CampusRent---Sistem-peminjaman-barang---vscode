## CampusRent - sistem peminjaman barang kampus

# 1 Tujuan

1. Mempermudah proses peminjaman dan pengembalian barang kampus.
2. Mempermudah pengelolaan data inventaris barang.
3. Memantau ketersediaan dan status barang.
4. Mengurangi kesalahan pencatatan transaksi.
5. Menerapkan konsep Pemrograman Berorientasi Objek menggunakan Java.

# 1.2 Manfaat

1. Bagi Mahasiswa: Mempermudah peminjaman barang untuk kebutuhan akademik.
2. Bagi Petugas: Mempermudah pengelolaan inventaris dan transaksi peminjaman.
3. Bagi Kampus: Meningkatkan keteraturan administrasi fasilitas kampus.
4. Bagi Pengembang: Menambah pengalaman dalam menerapkan konsep PBO menggunakan Java

| Aktor     | Peran                                                  |
| --------- | ------------------------------------------------------ |
| Mahasiswa | Melihat barang, mengajukan peminjaman, melihat riwayat |
| petugas   | Menyetujui/menolak peminjaman, mencatat pengembalian   |
| Admin     | Mengelola data barang, kategori, dan akun pengguna     |

# 1.3 Daftar Fitur

1. Login dan Registrasi
   Pengguna membuat akun dengan email dan password, lalu masuk sesuai perannya (Mahasiswa,
   Petugas, atau Admin). Sistem memvalidasi email agar tidak ganda dan memeriksa format
   password. Setelah login, tampilan dan menu yang muncul menyesuaikan peran pengguna.
   Class: Authenticatable, Pengguna, Mahasiswa, Petugas, Admin.
2. Daftar Barang Tersedia
   Mahasiswa dapat melihat barang kampus (proyektor, kamera, laptop, dan lainnya) yang masih
   tersedia beserta stok dan kondisinya. Daftar bisa difilter berdasarkan kategori dan dicari
   berdasarkan nama barang.
   Class: Barang, Kategori.
3. Pengajuan Peminjaman
   Mahasiswa memilih barang, mengisi tanggal pinjam dan tanggal rencana kembali, lalu mengirim
   pengajuan. Sistem menolak pengajuan jika stok habis atau tanggal rencana kembali lebih awal
   dari tanggal pinjam. Pengajuan baru berstatus DIAJUKAN.
   Class: Mahasiswa, Peminjaman, PeminjamanBarang.
4. Persetujuan Peminjaman
   Petugas melihat daftar pengajuan yang masuk, lalu menyetujui atau menolaknya. Jika disetujui,
   status berubah menjadi DISETUJUI dan stok barang berkurang otomatis. Jika ditolak, status
   menjadi DITOLAK dan stok tidak berubah.
   Class: Petugas, PeminjamanBarang, Barang.
5. Pengembalian Barang
   Saat barang dikembalikan, petugas mencatat tanggal pengembalian dan kondisi barang (baik,
   rusak ringan, atau rusak berat). Stok barang bertambah kembali, dan sistem memeriksa apakah
   pengembalian melewati tanggal rencana kembali.
   Class: Petugas, Pengembalian, Barang.
6. Denda Keterlambatan
   Jika barang dikembalikan terlambat, sistem otomatis menghitung denda dari jumlah hari
   terlambat dikalikan tarif per hari. Petugas kemudian mencatat pembayaran denda, dan statusnya
   berubah dari belum dibayar menjadi lunas.
   Class: Denda, Pengembalian.
7. Riwayat dan Laporan
   Mahasiswa dapat melihat riwayat peminjamannya sendiri beserta statusnya. Petugas dan Admin
   dapat mencetak laporan peminjaman, pengembalian, keterlambatan, dan daftar barang
   tersedia.
   Class: Laporan, Mahasiswa, PeminjamanBarang, Pengembalian, Denda.
8. Kelola Data Barang dan Kategori
   Admin menambah, mengubah, dan menghapus data barang maupun kategori, serta
   memperbarui stok. Sistem memastikan stok tidak bisa bernilai negatif. Admin juga dapat
   mengelola akun pengguna.
   Class: Admin, Barang, Kategori.
