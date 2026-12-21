package com.CampusRent_Backend.controllers;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
public class helloController {
    @GetMapping("/Hello")
    public String Hello() {
        return "testing backend";
    }
        
}
