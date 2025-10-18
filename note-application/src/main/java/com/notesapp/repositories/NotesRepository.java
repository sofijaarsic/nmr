package com.notesapp.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.notesapp.entity.Notes;

import java.util.List;

public interface NotesRepository extends JpaRepository<Notes, Long> {
    List<Notes> findByUserId(Long userId);
}
