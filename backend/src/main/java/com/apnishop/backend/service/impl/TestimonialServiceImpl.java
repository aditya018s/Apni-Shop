package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.Testimonial;
import com.apnishop.backend.repository.TestimonialRepository;
import com.apnishop.backend.service.TestimonialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

@Service
public class TestimonialServiceImpl implements TestimonialService {

    @Autowired
    private TestimonialRepository repo;

    @Override
    @Cacheable("testimonials")
    public List<Testimonial> getAll() {
        return repo.findAll();
    }

    @Override
    @CacheEvict(value = "testimonials", allEntries = true)
    public Testimonial create(String name, String designation, String review, String rating, String status, MultipartFile pic) throws IOException {
        Testimonial t = new Testimonial();
        if (name != null) t.setName(name);
        if (designation != null) t.setDesignation(designation);
        if (review != null) t.setReview(review);
        if (rating != null) t.setRating(Integer.parseInt(rating));
        if (status != null) t.setStatus(status.equals("true") || status.equals("1"));
        if (pic != null && !pic.isEmpty()) t.setPic(saveFile(pic));
        return repo.save(t);
    }

    @Override
    @CacheEvict(value = "testimonials", allEntries = true)
    public Testimonial update(Long id, String name, String designation, String review, String rating, String status, MultipartFile pic) throws IOException {
        Testimonial t = repo.findById(id).orElse(new Testimonial());
        t.setId(id);
        if (name != null) t.setName(name);
        if (designation != null) t.setDesignation(designation);
        if (review != null) t.setReview(review);
        if (rating != null) t.setRating(Integer.parseInt(rating));
        if (status != null) t.setStatus(status.equals("true") || status.equals("1"));
        if (pic != null && !pic.isEmpty()) t.setPic(saveFile(pic));
        return repo.save(t);
    }

    @Override
    @CacheEvict(value = "testimonials", allEntries = true)
    public void delete(Long id) {
        repo.deleteById(id);
    }

    private String saveFile(MultipartFile file) throws IOException {
        String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path dir = Paths.get("uploads/testimonial");
        Files.createDirectories(dir);
        Files.copy(file.getInputStream(), dir.resolve(filename), StandardCopyOption.REPLACE_EXISTING);
        return "testimonial/" + filename;
    }
}
