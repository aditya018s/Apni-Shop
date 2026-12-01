package com.apnishop.backend.controller;

import com.apnishop.backend.entity.Newsletter;
import com.apnishop.backend.service.NewsletterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/newsletter")
public class NewsletterController {

    @Autowired
    private NewsletterService service;

    @GetMapping
    public List<Newsletter> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Map<String, Object> subscribe(@RequestBody Newsletter newsletter) {
        if (service.existsByEmail(newsletter.getEmail())) {
            return Map.of("result", 0, "msg", "Email already subscribed");
        }
        service.subscribe(newsletter);
        return Map.of("result", 1, "msg", "Subscribed successfully");
    }

    @PutMapping("/{id}")
    public Newsletter update(@PathVariable Long id, @RequestBody Newsletter newsletter) {
        return service.update(id, newsletter);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "Unsubscribed");
    }
}
