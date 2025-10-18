package com.notesapp.services.impl;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.notesapp.entity.User;
import com.notesapp.repositories.UserRepository;
import com.notesapp.services.UserService;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;

    @Override
    public User save(User user) {
        return userRepository.save(user);
    }

    @Override
    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }
}
