
package com.CampusRent_Backend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // Menangani error dari proses bisnis
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, String>> menanganiRuntimeException(RuntimeException exception) {
        Map<String, String> response = Map.of(
                "status", "error",
                "message", exception.getMessage()
        );

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }

    // Menangani error yang tidak terduga
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, String>> menanganiException(Exception exception) {
        Map<String, String> response = Map.of(
                "status", "error",
                "message", "Terjadi kesalahan pada server"
        );

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
    }
}
