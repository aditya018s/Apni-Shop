package com.apnishop.backend.service;

import com.apnishop.backend.entity.SubCategory;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;

public interface SubCategoryService {
    List<SubCategory> getAll();
    SubCategory create(String name, String status, String maincategoryId, MultipartFile pic) throws IOException;
    SubCategory update(Long id, String name, String status, String maincategoryId, MultipartFile pic) throws IOException;
    void delete(Long id);
}
