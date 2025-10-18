package com.notesapp.services;

import org.springframework.web.multipart.MultipartFile;

import com.notesapp.entity.UserPhoto;

import java.util.List;

public interface UserPhotoService {
    List<UserPhoto> getAllForCurrentUser();
    void deletePhoto(Long photoId);
    UserPhoto saveCloudImage(String imageUrl);
}
