package com.notesapp.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.notesapp.entity.User;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}
