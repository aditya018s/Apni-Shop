package com.apnishop.backend.service;

import com.apnishop.backend.entity.Testimonial;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;

public interface TestimonialService {
    List<Testimonial> getAll();
    Testimonial create(String name, String designation, String review, String rating, String status, MultipartFile pic) throws IOException;
    Testimonial update(Long id, String name, String designation, String review, String rating, String status, MultipartFile pic) throws IOException;
    void delete(Long id);
}
