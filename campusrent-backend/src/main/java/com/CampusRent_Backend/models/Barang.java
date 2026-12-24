
package com.CampusRent_Backend.models;

import jakarta.persistence.*;

@Entity
@Table(name = "barang")
public class Barang {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idBarang;

    @Column(name = "nama_barang", nullable = false)
    private String namaBarang;

    @Column(columnDefinition = "TEXT")
    private String deskripsi;

    @Column(nullable = false)
    private Integer stok;

    @Column(nullable = false)
    private String kondisi;

    @ManyToOne
    @JoinColumn(name = "id_kategori")
    private Kategori kategori;

    // Constructor
    public Barang() {
    }

    // Getter dan Setter
    public Long getIdBarang() {
        return idBarang;
    }

    public void setIdBarang(Long idBarang) {
        this.idBarang = idBarang;
    }

    public String getNamaBarang() {
        return namaBarang;
    }

    public void setNamaBarang(String namaBarang) {
        this.namaBarang = namaBarang;
    }

    public String getDeskripsi() {
        return deskripsi;
    }

    public void setDeskripsi(String deskripsi) {
        this.deskripsi = deskripsi;
    }

    public Integer getStok() {
        return stok;
    }

    public void setStok(Integer stok) {
        if (stok < 0) {
            throw new IllegalArgumentException("Stok tidak boleh kosong");
        }
        this.stok = stok;
    }

    public String getKondisi() {
        return kondisi;
    }

    public void setKondisi(String kondisi) {
        this.kondisi = kondisi;
    }

    public Kategori getKategori() {
        return kategori;
    }

    public void setKategori(Kategori kategori) {
        this.kategori = kategori;
    }

    // Mengecek ketersediaan barang
    public boolean cekKetersediaan() {
        if(stok != null && stok > 0 ){
            throw new IllegalArgumentException("barang tersedia");
        } else {
            throw new IllegalArgumentException("barang tidak tersedia");
        }
    }
}
