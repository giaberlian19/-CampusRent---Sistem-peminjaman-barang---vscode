#Class Diagram
##CampusRent - Sistem peminjaman Barang dan Alat Kampus

## 1. Overview

Class Diagram merupakan diagram UML yang menggambarkan struktur sistem CampusRent, termasuk class, atribut, method, serta hubungan antar-class.

Sistem CampusRent menerapkan konsep Object-Oriented Programming (OOP) menggunakan bahasa pemrograman Java.

## 2. Class List

Berikut daftar class yang digunakan dalam sistem CampusRent.

| No  | Class            | Type           | Description                                     |
| --- | ---------------- | -------------- | ----------------------------------------------- |
| 1   | Auth             | Interface      | Mendefinisikan kontrak login dan logout.        |
| 2   | Pengguna         | Abstract Class | Class induk untuk seluruh pengguna sistem.      |
| 3   | Mahasiswa        | Concrete Class | Mengelola aktivitas peminjaman oleh mahasiswa.  |
| 4   | Petugas          | Concrete Class | Mengelola persetujuan dan pengembalian barang.  |
| 5   | Admin            | Concrete Class | Mengelola barang, kategori, dan akun pengguna.  |
| 6   | Barang           | Concrete Class | Menyimpan informasi barang dan ketersediaannya. |
| 7   | Kategori         | Concrete Class | Mengelompokkan barang berdasarkan kategori.     |
| 8   | Peminjaman       | Abstract Class | Class induk untuk proses peminjaman.            |
| 9   | PeminjamanBarang | Concrete Class | Mengelola transaksi peminjaman barang.          |
| 10  | Pengembalian     | Concrete Class | Mengelola proses pengembalian barang.           |
| 11  | Denda            | Concrete Class | Menghitung dan mencatat denda keterlambatan.    |
| 12  | Laporan          | Concrete Class | Menghasilkan laporan aktivitas peminjaman.      |

## 3. Class Diagram

Class Diagram CampusRent menggambarkan hubungan inheritance, interface, dan association antar-class.

```mermaid
classDiagram
    class Authenticatable {
        <<interface>>
        +login(username: String, password: String)boolean
        +logout()void
    }

    class Pengguna {
        <<abstract>>
#String idPengguna
#String nama
#String email
#String password
+Pengguna(idPengguna: String, nama: String, email: String, password: String)
+getIdPengguna() String
+setIdPengguna(idPengguna: String) void
+getNama() String
+setNama(nama: String) void
+getEmail() String
+setEmail(email: String) void
+getPassword() String
+setPassword(password: String) void
+getInfoPengguna() String

    }

    class Mahasiswa {
        -String nim
        +Mahasiswa(idPengguna: String, nama: String, email: String, password: String, nim: String)
        +getNim() String
        +setNim(nim: String) void
        +ajukanPeminjaman() void
        +lihatRiwayat() void
    }

    class Petugas {
        -String nip
        +Petugas(idPengguna: String, nama: String, email: String, password: String, nip: String)
        +getNip() String
        +setNip(nip: String) void
        +setujuiPeminjaman(id: String) void
        +tolakPeminjaman(id: String) void
        +catatPengembalian(id: String) void
    }

    class Admin {
        +Admin(idPengguna: String, nama: String, email: String, password: String)
        +tambahBarang(b: Barang) void
        +ubahBarang(b: Barang) void
        +hapusBarang(id: String) void
        +kelolaAkun() void
    }

    class Barang {
        -String idBarang
        -String namaBarang
        -String kondisi
        -int stok
        +Barang(idBarang: String, namaBarang: String, kondisi: String, stok: int)
        +getIdBarang() String
        +setIdBarang(id: String) void
        +getNamaBarang() String
        +setNamaBarang(nama: String) void
        +getKondisi() String
        +setKondisi(kondisi: String) void
        +getStok() int
        +setStok(stok: int) void
        +cekKetersediaan() boolean
    }

    class Kategori {
        -String idKategori
        -String namaKategori
        +Kategori(idKategori: String, namaKategori: String)
        +getIdKategori() String
        +setIdKategori(id: String) void
        +getNamaKategori() String
        +setNamaKategori(nama: String) void
        +tambahKategori() void
        +ubahKategori() void
    }

    class Peminjaman {
        <<Abstract>>
        #String idPeminjaman
        #Date tanggalPeminjaman
        +Peminjaman(idPeminjaman: String, tanggalPeminjaman: Date)
        +getIdPeminjaman() String
        +setIdPeminjaman(id: String) void
        +getTanggalPeminjaman() Date
        +setTanggalPeminjaman(tgl: Date) void
        +prosesPeminjaman()* void
    }

    class PeminjamanBarang {
        -Date tanggalRencanaKembali
        -String statusPeminjaman
        +PeminjamanBarang(idPeminjaman: String, tanggalPeminjaman: Date, tanggalRencanaKembali: Date, statusPeminjaman: String)
        +getTanggalRencanaKembali() Date
        +setTanggalRencanaKembali(tgl: Date) void
        +getStatusPeminjaman() String
        +setStatusPeminjaman(status: String) void
        +prosesPeminjaman() void
        +setujuiPeminjaman() void
        +tolakPeminjaman() void
    }

    class Pengembalian {
        -String idPengembalian
        -Date tanggalDikembalikan
        -String kondisiBarangKembali
        +Pengembalian(idPengembalian: String, tanggalDikembalikan: Date, kondisiBarangKembali: String)
        +getIdPengembalian() String
        +setIdPengembalian(id: String) void
        +getTanggalDikembalikan() Date
        +setTanggalDikembalikan(tgl: Date) void
        +getKondisiBarangKembali() String
        +setKondisiBarangKembali(kondisi: String) void
        +catatPengembalian() void
        +periksaTanggal() boolean
    }

    class Denda {
        -String idDenda
        -int jumlahHariTerlambat
        -double nominalDenda
        -String statusPembayaran
        +Denda(idDenda: String, jumlahHariTerlambat: int, nominalDenda: double, statusPembayaran: String)
        +getIdDenda() String
        +setIdDenda(id: String) void
        +getJumlahHariTerlambat() int
        +setJumlahHariTerlambat(hari: int) void
        +getNominalDenda() double
        +setNominalDenda(nominal: double) void
        +getStatusPembayaran() String
        +setStatusPembayaran(status: String) void
        +hitungDenda() double
        +catatPembayaranDenda() void

    }

    class Laporan {
        -String idLaporan
        -String jenisLaporan
        +Laporan(idLaporan: String, jenisLaporan: String)
        +getIdLaporan() String
        +setIdLaporan(id: String) void
        +getJenisLaporan() String
        +setJenisLaporan(jenis: String) void
        +cetakLaporanPeminjaman() void
        +cetakLaporanPengembalian() void
        +cetakLaporanKeterlambatan() void
        +tampilkanBarangTersedia() void
    }

    Authenticatable <|.. Pengguna
    Pengguna <|-- Mahasiswa
    Pengguna <|-- Petugas
    Pengguna <|-- Admin

    Peminjaman <|-- PeminjamanBarang

    Kategori "1" --> "*" Barang
    Mahasiswa "1" --> "*" PeminjamanBarang
    PeminjamanBarang "*" --> "*" Barang
    Petugas --> PeminjamanBarang : menyetujui / menolak
    Petugas --> Pengembalian : mencatat
    PeminjamanBarang "1" --> "0..1" Pengembalian
    Pengembalian "1" --> "0..1" Denda
    Mahasiswa --> Laporan : melihat riwayat
    Petugas --> Laporan : mencetak
    Admin --> Barang : mengelola
    Admin --> Kategori : mengelola
    Admin --> Pengguna : mengelola akun
```

## 4. Class Relationship

### 4.1 Inheritance

Inheritance merupakan hubungan pewarisan atribut dan method dari parent class kepada child class.

Penerapan pada CampusRent:

- Pengguna menjadi parent class untuk Mahasiswa, Petugas, dan Admin.
- Peminjaman menjadi parent class untuk PeminjamanBarang.

### 4.2 Interface

Interface digunakan sebagai kontrak method yang harus diimplementasikan oleh class.

Penerapan:

- Authenticatable menyediakan method login() dan logout().
- Pengguna mengimplementasikan interface Authenticatable sehingga turunannya memiliki kontrak autentikasi tersebut.

### 4.3 Association

Association menggambarkan hubungan antara dua class yang saling berinteraksi.

Penerapan:

- Mahasiswa berhubungan dengan PeminjamanBarang.
- Kategori berhubungan dengan Barang.
- Petugas berhubungan dengan PeminjamanBarang dan Pengembalian.
- Pengembalian berhubungan dengan Denda.
- Admin berhubungan dengan pengelolaan Barang, Kategori, dan Pengguna.

## 5. OOP Implementation

CampusRent menerapkan beberapa konsep Object-Oriented Programming (OOP).

| Concept        | Implementation                                                                                                                           |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Inheritance    | Pengguna diwariskan kepada Mahasiswa, Petugas, dan Admin. Peminjaman diwariskan kepada PeminjamanBarang.                                 |
| Abstract Class | Pengguna dan Peminjaman digunakan sebagai abstract class.                                                                                |
| Interface      | Authenticatable menyediakan kontrak login() dan logout().                                                                                |
| Encapsulation  | Atribut menggunakan private/protected dan diakses melalui getter/setter dengan validasi.                                                 |
| Polymorphism   | getInfoPengguna() memberikan informasi berbeda berdasarkan jenis pengguna. prosesPeminjaman() diimplementasikan sesuai jenis peminjaman. |
| Collection     | ArrayList digunakan untuk menyimpan data Barang, PeminjamanBarang, dan Pengguna.                                                         |
| Static & Final | Denda.TARIF_PER_HARI digunakan sebagai konstanta dan ID otomatis menggunakan static counter.                                             |

## 6. Class Method Details

Berikut method utama yang digunakan berdasarkan pembagian fitur dalam proposal.

| Class           | Method                 | Description                             |
| --------------- | ---------------------- | --------------------------------------- |
| Authenticatable | login()                | Melakukan autentikasi pengguna.         |
| Authenticatable | logout()               | Mengakhiri sesi pengguna.               |
| Pengguna        | getInfoPengguna()      | Menampilkan informasi pengguna.         |
| Mahasiswa       | ajukanPeminjaman()     | Mengajukan peminjaman barang.           |
| Mahasiswa       | lihatRiwayat()         | Melihat riwayat peminjaman.             |
| Petugas         | setujuiPeminjaman()    | Menyetujui pengajuan peminjaman.        |
| Petugas         | tolakPeminjaman()      | Menolak pengajuan peminjaman.           |
| Petugas         | catatPengembalian()    | Mencatat pengembalian barang.           |
| Admin           | kelolaAkun()           | Mengelola akun pengguna.                |
| Barang          | cekKetersediaan()      | Memeriksa ketersediaan barang.          |
| Peminjaman      | prosesPeminjaman()     | Method abstrak untuk proses peminjaman. |
| Pengembalian    | periksaTanggal()       | Memeriksa keterlambatan pengembalian.   |
| Denda           | hitungDenda()          | Menghitung denda keterlambatan.         |
| Denda           | catatPembayaranDenda() | Mencatat pembayaran denda.              |
| Laporan         | cetakLaporan()         | Menghasilkan laporan sistem.            |

## 7. Notes

1. Class Diagram ini menjadi acuan dalam implementasi source code Java.
2. Setiap class dikembangkan sesuai tanggung jawab dan fungsinya.
3. Atribut dan method dapat disesuaikan selama proses implementasi.
4. Hubungan antar-class harus konsisten dengan proses bisnis CampusRent.
5. Validasi diperlukan untuk menjaga konsistensi data, seperti stok tidak boleh negatif dan tanggal pengembalian tidak boleh lebih awal dari tanggal peminjaman.
