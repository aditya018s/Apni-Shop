package com.apnishop.backend.controller;

import com.apnishop.backend.entity.ContactUs;
import com.apnishop.backend.service.ContactUsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/contactus")
public class ContactUsController {

    @Autowired
    private ContactUsService service;

    @GetMapping
    public List<ContactUs> getAll() {
        return service.getAll();
    }

    @PostMapping
    public ContactUs create(@RequestBody ContactUs contactUs) {
        return service.create(contactUs);
    }

    @PutMapping("/{id}")
    public ContactUs markRead(@PathVariable Long id, @RequestBody ContactUs contactUs) {
        return service.markRead(id, contactUs);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "Message deleted");
    }
}
