package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.Faq;
import com.apnishop.backend.repository.FaqRepository;
import com.apnishop.backend.service.FaqService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FaqServiceImpl implements FaqService {

    @Autowired
    private FaqRepository repo;

    @Override
    public List<Faq> getAll() {
        return repo.findAll();
    }

    @Override
    public Faq create(Faq faq) {
        return repo.save(faq);
    }

    @Override
    public Faq update(Long id, Faq faq) {
        faq.setId(id);
        return repo.save(faq);
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }
}
