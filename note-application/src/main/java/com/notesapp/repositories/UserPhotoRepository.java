package com.notesapp.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.notesapp.entity.UserPhoto;

import java.util.List;

public interface UserPhotoRepository extends JpaRepository<UserPhoto, Long> {
    List<UserPhoto> findByUserId(Long userId);
}
