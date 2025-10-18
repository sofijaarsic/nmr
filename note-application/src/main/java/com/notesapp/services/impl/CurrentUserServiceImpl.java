package com.notesapp.services.impl;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.notesapp.services.CurrentUserService;

@Service
public class CurrentUserServiceImpl implements CurrentUserService {
    @Override
    public String getCurrentUserEmail() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return auth.getName();  // email iz JWT tokena
    }
}
