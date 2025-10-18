package com.notesapp.services;

import com.notesapp.dto.AuthRequest;

public interface AuthService {
    String register(AuthRequest request);
    String login(AuthRequest request);
}
