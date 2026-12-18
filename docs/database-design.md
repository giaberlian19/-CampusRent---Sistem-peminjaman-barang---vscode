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
        #String IdPengguna
        #nama
        #email
        #password
        +Pengguna(idPengguna String, nama String, email String  password String)
        +getIdPengguna()String
        +setIdPengguna(idPengguna String)void

    }

    class Mahasiswa {
        +nim
        +ajukanPeminjaman()
        +lihatRiwayat()
        +getInfoPengguna()
    }

    class Petugas {
        +nip
        +setujuiPeminjaman()
        +tolakPeminjaman()
        +catatPengembalian()
        +getInfoPengguna()
    }

    class Admin {
        +kelolaAkun()
        +tambahBarang()
        +ubahBarang()
        +hapusBarang()
        +getInfoPengguna()
    }

    class Barang {
        +idBarang
        +namaBarang
        +stok
        +kondisi
        +cekKetersediaan()
    }

    class Kategori {
        +idKategori
        +namaKategori
    }

    class Peminjaman {
        <<abstract>>
        +prosesPeminjaman()
    }

    class PeminjamanBarang {
        +idPeminjaman
        +tanggalPinjam
        +tanggalRencanaKembali
        +status
        +prosesPeminjaman()
    }

    class Pengembalian {
        +idPengembalian
        +tanggalPengembalian
        +kondisiBarang
        +periksaTanggal()
    }

    class Denda {
        +idDenda
        +jumlahDenda
        +statusPembayaran
        +TARIF_PER_HARI$
        +hitungDenda()
        +catatPembayaranDenda()
    }

    class Laporan {
        +cetakLaporan()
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
