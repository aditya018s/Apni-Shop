package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.ContactUs;
import com.apnishop.backend.repository.ContactUsRepository;
import com.apnishop.backend.service.ContactUsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContactUsServiceImpl implements ContactUsService {

    @Autowired
    private ContactUsRepository repo;

    @Override
    public List<ContactUs> getAll() {
        return repo.findAll();
    }

    @Override
    public ContactUs create(ContactUs contactUs) {
        return repo.save(contactUs);
    }

    @Override
    public ContactUs markRead(Long id, ContactUs contactUs) {
        contactUs.setId(id);
        return repo.save(contactUs);
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }
}
