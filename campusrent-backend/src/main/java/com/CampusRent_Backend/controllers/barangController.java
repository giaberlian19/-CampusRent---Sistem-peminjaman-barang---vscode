
package com.CampusRent_Backend.controllers;

import com.CampusRent_Backend.models.Barang;
import com.CampusRent_Backend.service.BarangService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/barang")
public class BarangController {

    private final BarangService barangService;

    public BarangController(BarangService barangService) {
        this.barangService = barangService;
    }

    // Menampilkan semua barang
    @GetMapping
    public ResponseEntity<List<Barang>> getAllBarang() {
        List<Barang> barang = barangService.getAllBarang();
        return ResponseEntity.ok(barang);
    }

    // Menampilkan barang berdasarkan ID
    @GetMapping("/{id}")
    public ResponseEntity<Barang> getBarangById(@PathVariable Long id) {
        Barang barang = barangService.getBarangById(id);
        return ResponseEntity.ok(barang);
    }

    // Menambahkan barang
    @PostMapping
    public ResponseEntity<Barang> createBarang(@RequestBody Barang barang) {
        Barang newBarang = barangService.createBarang(barang);
        return ResponseEntity.ok(newBarang);
    }

    // Mengubah data barang
    @PutMapping("/{id}")
    public ResponseEntity<Barang> updateBarang(
            @PathVariable Long id,
            @RequestBody Barang barang) {

        Barang updatedBarang = barangService.updateBarang(id, barang);
        return ResponseEntity.ok(updatedBarang);
    }

    // Menghapus barang
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBarang(@PathVariable Long id) {
        barangService.deleteBarang(id);
        return ResponseEntity.noContent().build();
    }
}
