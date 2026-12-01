package com.apnishop.backend.controller;

import com.apnishop.backend.entity.Faq;
import com.apnishop.backend.service.FaqService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/faq")
public class FaqController {

    @Autowired
    private FaqService service;

    @GetMapping
    public List<Faq> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Faq create(@RequestBody Faq faq) {
        return service.create(faq);
    }

    @PutMapping("/{id}")
    public Faq update(@PathVariable Long id, @RequestBody Faq faq) {
        return service.update(id, faq);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "FAQ deleted");
    }
}
