package com.notesapp.services.impl;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.notesapp.entity.Notes;
import com.notesapp.entity.User;
import com.notesapp.repositories.NotesRepository;
import com.notesapp.repositories.UserRepository;
import com.notesapp.services.CurrentUserService;
import com.notesapp.services.NotesService;

import org.springframework.security.access.AccessDeniedException;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NotesServiceImpl implements NotesService {
    private final CurrentUserService currentUserService;
    private final UserRepository userRepository;
    private final NotesRepository notesRepository;

    @Override
    public List<Notes> getAllForCurrentUser() {
        String email = currentUserService.getCurrentUserEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return notesRepository.findByUserId(user.getId());
    }

    @Override
    public Notes getById(Long id) {
        String email = currentUserService.getCurrentUserEmail();
        User currentUser = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        Notes note = notesRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        if (!note.getUser().getId().equals(currentUser.getId())) {
            throw new AccessDeniedException("You are not allowed to view this note");
        }

        return note;
    }

    @Override
    @Transactional
    public Notes create(Notes request) {
        String email = currentUserService.getCurrentUserEmail();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Notes note = new Notes();
        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        note.setUser(user);

        return notesRepository.save(note);
    }


    @Override
    public Notes update(Long noteId, Notes updated) {
        Notes existing = notesRepository.findById(noteId)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        existing.setTitle(updated.getTitle());
        existing.setContent(updated.getContent());

        return notesRepository.save(existing);
    }

    @Override
    public void delete(Long noteId) {
        notesRepository.deleteById(noteId);
    }
}
