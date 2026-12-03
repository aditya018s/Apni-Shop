package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.MainCategory;
import com.apnishop.backend.repository.MainCategoryRepository;
import com.apnishop.backend.service.MainCategoryService;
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
public class MainCategoryServiceImpl implements MainCategoryService {

    @Autowired
    private MainCategoryRepository repo;

    @Override
    @Cacheable("maincategories")
    public List<MainCategory> getAll() {
        return repo.findAll();
    }

    @Override
    @CacheEvict(value = {"maincategories", "products", "product"}, allEntries = true)
    public MainCategory create(String name, String status, MultipartFile pic) throws IOException {
        MainCategory cat = new MainCategory();
        if (name != null) cat.setName(name);
        if (status != null) cat.setStatus(status.equals("true") || status.equals("1"));
        if (pic != null && !pic.isEmpty()) cat.setPic(saveFile(pic));
        return repo.save(cat);
    }

    @Override
    @CacheEvict(value = {"maincategories", "products", "product"}, allEntries = true)
    public MainCategory update(Long id, String name, String status, MultipartFile pic) throws IOException {
        MainCategory cat = repo.findById(id).orElse(new MainCategory());
        cat.setId(id);
        if (name != null) cat.setName(name);
        if (status != null) cat.setStatus(status.equals("true") || status.equals("1"));
        if (pic != null && !pic.isEmpty()) cat.setPic(saveFile(pic));
        return repo.save(cat);
    }

    @Override
    @CacheEvict(value = {"maincategories", "products", "product"}, allEntries = true)
    public void delete(Long id) {
        repo.deleteById(id);
    }

    private String saveFile(MultipartFile file) throws IOException {
        String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path dir = Paths.get("uploads/maincategory");
        Files.createDirectories(dir);
        Files.copy(file.getInputStream(), dir.resolve(filename), StandardCopyOption.REPLACE_EXISTING);
        return "maincategory/" + filename;
    }
}
