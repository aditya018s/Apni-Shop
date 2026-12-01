package com.apnishop.backend.service;

import com.apnishop.backend.entity.Newsletter;
import java.util.List;

public interface NewsletterService {
    List<Newsletter> getAll();
    Newsletter subscribe(Newsletter newsletter);
    Newsletter update(Long id, Newsletter newsletter);
    void delete(Long id);
    boolean existsByEmail(String email);
}
