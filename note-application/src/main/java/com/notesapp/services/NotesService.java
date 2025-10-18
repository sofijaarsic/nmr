package com.notesapp.services;

import java.util.List;

import com.notesapp.entity.Notes;

public interface NotesService {
    List<Notes> getAllForCurrentUser();
    Notes getById(Long id);
    Notes create(Notes newNote);
    Notes update(Long noteId, Notes updatedNote);
    void delete(Long noteId);
}
