package com.CampusRent_Backend.repositories;

import com.CampusRent_Backend.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface penggunaRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean exexistsByEmail(String email);
}
