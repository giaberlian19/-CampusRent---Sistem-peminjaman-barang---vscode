package com.CampusRent_Backend.models;

import jakarta.persistence.Column;
import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("petugas")
public class Petugas extends User {
	
    @Column(name = "nip", unique = true)
    private String nip;

    public Petugas(){

    }

    public String getNip(){
        return nip;
    }

    public void setnip(String nip){
        this.nip = nip;
    }

    @Override
    public String getInfoUser(){
        return "Petugas : " + getNama() + " | NIP : "  + nip;
    }

    @Override
    public void login(){
        System.out.println("petugas berhasil login");
    }

    @Override
    public void logout(){
        System.out.println("petugas berhasil logout");
    }
}

