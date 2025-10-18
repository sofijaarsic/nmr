package com.notesapp.controllers;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.notesapp.entity.UserPhoto;
import com.notesapp.services.UserPhotoService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/user-photos")
@RequiredArgsConstructor
public class UserPhotoController {
    private final UserPhotoService userPhotoService;

    @PostMapping("/cloud")
    public ResponseEntity<UserPhoto> saveCloudPhoto(@RequestBody Map<String, String> body) {
        String imageUrl = body.get("imageUrl");
        UserPhoto photo = userPhotoService.saveCloudImage(imageUrl);
        return ResponseEntity.ok(photo);
    }

    @GetMapping
    public ResponseEntity<List<UserPhoto>> getAllPhotos() {
        List<UserPhoto> photos = userPhotoService.getAllForCurrentUser();
        return ResponseEntity.ok(photos);
    }

    @DeleteMapping("/{photoId}")
    public ResponseEntity<Void> deletePhoto(@PathVariable Long photoId) {
        userPhotoService.deletePhoto(photoId);
        return ResponseEntity.noContent().build();
    }
}
