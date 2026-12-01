package com.apnishop.backend.controller;

import com.apnishop.backend.entity.Testimonial;
import com.apnishop.backend.service.TestimonialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/testimonial")
public class TestimonialController {

    @Autowired
    private TestimonialService service;

    @GetMapping
    public List<Testimonial> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Testimonial create(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String designation,
            @RequestParam(required = false) String review,
            @RequestParam(required = false) String rating,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) MultipartFile pic) throws IOException {
        return service.create(name, designation, review, rating, status, pic);
    }

    @PutMapping( "/{id}")
    public Testimonial update(
            @PathVariable Long id,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String designation,
            @RequestParam(required = false) String review,
            @RequestParam(required = false) String rating,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) MultipartFile pic) throws IOException {
        return service.update(id, name, designation, review, rating, status, pic);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "Testimonial deleted");
    }
}
