
package com.campusrent.repositories;

import com.campusrent.models.Kategori;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface KategoriRepository extends JpaRepository<Kategori, Long> {

    // Mencari kategori berdasarkan nama
    Optional<Kategori> findByNamaKategoriIgnoreCase(String namaKategori);

    // Memeriksa apakah nama kategori sudah digunakan
    boolean existsByNamaKategoriIgnoreCase(String namaKategori);
}
