package com.notesapp.services.impl;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.notesapp.entity.User;
import com.notesapp.entity.UserPhoto;
import com.notesapp.repositories.UserPhotoRepository;
import com.notesapp.repositories.UserRepository;
import com.notesapp.services.CurrentUserService;
import com.notesapp.services.UserPhotoService;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserPhotoServiceImpl implements UserPhotoService {
    private final UserPhotoRepository userPhotoRepository;
    private final UserRepository userRepository;
    private final CurrentUserService currentUserService;

    @Override
    public List<UserPhoto> getAllForCurrentUser() {
        String email = currentUserService.getCurrentUserEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return userPhotoRepository.findByUserId(user.getId());
    }

    @Override
    public void deletePhoto(Long photoId) {
        userPhotoRepository.deleteById(photoId);
    }

    @Override
    public UserPhoto saveCloudImage(String imageUrl) {
        String email = currentUserService.getCurrentUserEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserPhoto photo = new UserPhoto();
        photo.setImageUrl(imageUrl);
        photo.setUser(user);
        photo.setCreatedAt(LocalDateTime.now());

        return userPhotoRepository.save(photo);
    }

}
