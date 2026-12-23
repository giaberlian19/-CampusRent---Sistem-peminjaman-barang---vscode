
// cspell:ignore kategori
package com.CampusRent_Backend.controllers;

import com.CampusRent_Backend.models.Kategori;
import com.CampusRent_Backend.service.KategoriService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/kategori")
public class kategoriController {

    private final KategoriService kategoriService;

    public kategoriController(KategoriService kategoriService) {
        this.kategoriService = kategoriService;
    }

    // Menampilkan semua kategori
    @GetMapping
    public ResponseEntity<List<Kategori>> getAllKategori() {
        List<Kategori> kategori = kategoriService.getAllKategori();
        return ResponseEntity.ok(kategori);
    }

    // Menampilkan kategori berdasarkan ID
    @GetMapping("/{id}")
    public ResponseEntity<Kategori> getKategoriById(
            @PathVariable Long id) {

        Kategori kategori = kategoriService.getKategoriById(id);
        return ResponseEntity.ok(kategori);
    }

    // Menambahkan kategori
    @PostMapping
    public ResponseEntity<Kategori> createKategori(
            @RequestBody Kategori kategori) {

        Kategori newKategori = kategoriService.createKategori(kategori);
        return ResponseEntity.ok(newKategori);
    }

    // Mengubah kategori
    @PutMapping("/{id}")
    public ResponseEntity<Kategori> updateKategori(
            @PathVariable Long id,
            @RequestBody Kategori kategori) {

        Kategori updatedKategori =
                kategoriService.updateKategori(id, kategori);

        return ResponseEntity.ok(updatedKategori);
    }

    // Menghapus kategori
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteKategori(
            @PathVariable Long id) {

        kategoriService.deleteKategori(id);
        return ResponseEntity.noContent().build();
    }
}
