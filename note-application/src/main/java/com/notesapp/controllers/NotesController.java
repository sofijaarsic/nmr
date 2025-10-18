package com.notesapp.controllers;


import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.notesapp.entity.Notes;
import com.notesapp.services.NotesService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
public class NotesController {
    private final NotesService notesService;

    @GetMapping
    public List<Notes> getAllForCurrentUser() {
        return notesService.getAllForCurrentUser();
    }

    @GetMapping("/{noteId}")
    public Notes getById(@PathVariable("noteId") Long id) {
        return notesService.getById(id);
    }

    @PostMapping
    public Notes create(@Valid @RequestBody Notes request) {
        return notesService.create(request);
    }

    @PutMapping("/{noteId}")
    public Notes update(@PathVariable Long noteId,@Valid @RequestBody Notes note) {
        return notesService.update(noteId, note);
    }

    @DeleteMapping("/{noteId}")
    public void delete(@PathVariable Long noteId) {
        notesService.delete(noteId);
    }
}
