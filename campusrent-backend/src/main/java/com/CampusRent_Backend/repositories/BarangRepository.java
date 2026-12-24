
package com.campusrent.repositories;

import com.campusrent.models.Barang;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BarangRepository extends JpaRepository<Barang, Long> {

    // Mencari barang berdasarkan nama
    List<Barang> findByNamaBarangContainingIgnoreCase(String namaBarang);

    // Mencari barang berdasarkan kategori
    List<Barang> findByKategori_IdKategori(Long idKategori);

    // Menampilkan barang yang tersedia
    List<Barang> findByStokGreaterThan(Integer stok);

    // Mencari barang berdasarkan kategori dan nama
    List<Barang> findByKategori_IdKategoriAndNamaBarangContainingIgnoreCase(
            Long idKategori, String namaBarang
    );
}
