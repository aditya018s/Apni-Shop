package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.Newsletter;
import com.apnishop.backend.repository.NewsletterRepository;
import com.apnishop.backend.service.NewsletterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NewsletterServiceImpl implements NewsletterService {

    @Autowired
    private NewsletterRepository repo;

    @Override
    public List<Newsletter> getAll() {
        return repo.findAll();
    }

    @Override
    public Newsletter subscribe(Newsletter newsletter) {
        if (newsletter.getStatus() == null) {
            newsletter.setStatus(true);
        }
        return repo.save(newsletter);
    }

    @Override
    public Newsletter update(Long id, Newsletter newsletter) {
        Newsletter existing = repo.findById(id).orElseThrow();
        if (newsletter.getStatus() != null) {
            existing.setStatus(newsletter.getStatus());
        }
        if (newsletter.getEmail() != null) {
            existing.setEmail(newsletter.getEmail());
        }
        return repo.save(existing);
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }

    @Override
    public boolean existsByEmail(String email) {
        return repo.existsByEmail(email);
    }
}
