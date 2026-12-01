package com.apnishop.backend.service;

import com.apnishop.backend.entity.Faq;
import java.util.List;

public interface FaqService {
    List<Faq> getAll();
    Faq create(Faq faq);
    Faq update(Long id, Faq faq);
    void delete(Long id);
}
