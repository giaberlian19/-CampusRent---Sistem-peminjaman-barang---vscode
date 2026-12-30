package com.CampusRent_Backend.models;

import org.hibernate.annotations.DialectOverride.OverridesAnnotation;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "Admin")
public class Admin extends User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    @Column(name = "Admin")
    private String Admin;

    public Admin(){

    }

    public String getAdmin(){
        return Admin;
    }

    public void setAdmin(String Admin){
        this.Admin = Admin;
    }

    @Override
    public String getInfoUser(){
        return "admin : " + getNama() + "akses : " + Admin;
    }

    @Override
    public void login(){
        System.out.println("admin berhasil login");
    }
    
    @Override
    public void logout(){
        System.out.println("admin berhasil logout");
    }

}
