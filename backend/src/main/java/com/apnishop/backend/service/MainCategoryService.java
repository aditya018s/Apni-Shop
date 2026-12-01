package com.apnishop.backend.service;

import com.apnishop.backend.entity.MainCategory;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;

public interface MainCategoryService {
    List<MainCategory> getAll();
    MainCategory create(String name, String status, MultipartFile pic) throws IOException;
    MainCategory update(Long id, String name, String status, MultipartFile pic) throws IOException;
    void delete(Long id);
}
