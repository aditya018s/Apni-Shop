package com.apnishop.backend.service;

import com.apnishop.backend.entity.Brand;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;

public interface BrandService {
    List<Brand> getAll();
    Brand create(String name, String status, MultipartFile pic) throws IOException;
    Brand update(Long id, String name, String status, MultipartFile pic) throws IOException;
    void delete(Long id);
}
