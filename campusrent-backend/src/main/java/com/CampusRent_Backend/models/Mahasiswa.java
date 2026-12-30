
package com.CampusRent_Backend.models;

import jakarta.persistence.Column;
import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("mahasiswa")
public class Mahasiswa extends User {

    @Column(name = "nim", unique = true)
    private String nim;

    public Mahasiswa() {
    }

    public String getNim() {
        return nim;
    }

    public void setNim(String nim) {
        this.nim = nim;
    }

    @Override
    public String getInfoUser() {
        return "Mahasiswa : " + getNama() + " | NIM : " + nim;
    }

    @Override
    public void login() {
        System.out.println("Mahasiswa berhasil login");
    }

    @Override
    public void logout() {
        System.out.println("Mahasiswa berhasil logout");
    }
}
