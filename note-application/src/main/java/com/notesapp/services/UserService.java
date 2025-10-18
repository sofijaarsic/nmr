package com.notesapp.services;

import java.util.Optional;

import com.notesapp.entity.User;

public interface UserService {
    User save(User user);
    Optional<User> findByEmail(String email);
}
