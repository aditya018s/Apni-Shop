package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.Faq;
import com.apnishop.backend.repository.FaqRepository;
import com.apnishop.backend.service.FaqService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FaqServiceImpl implements FaqService {

    @Autowired
    private FaqRepository repo;

    @Override
    @Cacheable("faqs")
    public List<Faq> getAll() {
        return repo.findAll();
    }

    @Override
    @CacheEvict(value = "faqs", allEntries = true)
    public Faq create(Faq faq) {
        return repo.save(faq);
    }

    @Override
    @CacheEvict(value = "faqs", allEntries = true)
    public Faq update(Long id, Faq faq) {
        faq.setId(id);
        return repo.save(faq);
    }

    @Override
    @CacheEvict(value = "faqs", allEntries = true)
    public void delete(Long id) {
        repo.deleteById(id);
    }
}
