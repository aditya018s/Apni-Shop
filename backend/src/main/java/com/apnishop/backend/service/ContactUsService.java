package com.apnishop.backend.service;

import com.apnishop.backend.entity.ContactUs;
import java.util.List;

public interface ContactUsService {
    List<ContactUs> getAll();
    ContactUs create(ContactUs contactUs);
    ContactUs markRead(Long id, ContactUs contactUs);
    void delete(Long id);
}
