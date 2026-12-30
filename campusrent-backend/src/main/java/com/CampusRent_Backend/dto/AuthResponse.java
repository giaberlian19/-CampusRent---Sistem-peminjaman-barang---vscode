package com.CampusRent_Backend.dto;

public class AuthResponse {

    private Long idPengguna;
    private String nama;
    private String email;
    private String jenisPengguna;
    private String informasi;

    public AuthResponse() {
    }

    public AuthResponse(Long idPengguna, String nama, String email,String jenisPengguna, String informasi) {
        this.idPengguna = idPengguna;
        this.nama = nama;
        this.email = email;
        this.jenisPengguna = jenisPengguna;
        this.informasi = informasi;
    }

    public Long getIdPengguna() {
        return idPengguna;
    }

    public String getNama() {
        return nama;
    }

    public String getEmail() {
        return email;
    }

    public String getJenisPengguna() {
        return jenisPengguna;
    }

    public String getInformasi() {
        return informasi;
    }
}
