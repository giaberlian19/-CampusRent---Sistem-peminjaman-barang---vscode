
package com.CampusRent_Backend.models;

import jakarta.persistence.*;

@Entity
@Table(name = "pengguna")
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "jenis_pengguna")
public abstract class User implements authenticatable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idPengguna;

    @Column(nullable = false)
    private String nama;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    // Constructor
    public User() {
    }

    // Getter dan Setter
    public Long getIdPengguna() {
        return idPengguna;
    }

    public void setIdPengguna(Long idPengguna) {
        this.idPengguna = idPengguna;
    }

    public String getNama() {
        return nama;
    }

    public void setNama(String nama) {
        this.nama = nama;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    // Method abstract
    public abstract String getInfoUser();
    public abstract void login();
    public abstract void logout();
}
