package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.SubCategory;
import com.apnishop.backend.repository.MainCategoryRepository;
import com.apnishop.backend.repository.SubCategoryRepository;
import com.apnishop.backend.service.SubCategoryService;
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
public class SubCategoryServiceImpl implements SubCategoryService {

    @Autowired
    private SubCategoryRepository repo;

    @Autowired
    private MainCategoryRepository mainCatRepo;

    @Override
    @Cacheable("subcategories")
    public List<SubCategory> getAll() {
        return repo.findAll();
    }

    @Override
    @CacheEvict(value = {"subcategories", "products", "product"}, allEntries = true)
    public SubCategory create(String name, String status, String maincategoryId, MultipartFile pic) throws IOException {
        SubCategory sub = new SubCategory();
        if (name != null) sub.setName(name);
        if (status != null) sub.setStatus(status.equals("true") || status.equals("1"));
        if (maincategoryId != null && !maincategoryId.isEmpty() && !maincategoryId.equals("null")) {
            mainCatRepo.findById(Long.parseLong(maincategoryId)).ifPresent(sub::setMainCategory);
        }
        if (pic != null && !pic.isEmpty()) sub.setPic(saveFile(pic));
        return repo.save(sub);
    }

    @Override
    @CacheEvict(value = {"subcategories", "products", "product"}, allEntries = true)
    public SubCategory update(Long id, String name, String status, String maincategoryId, MultipartFile pic) throws IOException {
        SubCategory sub = repo.findById(id).orElse(new SubCategory());
        sub.setId(id);
        if (name != null) sub.setName(name);
        if (status != null) sub.setStatus(status.equals("true") || status.equals("1"));
        if (maincategoryId != null && !maincategoryId.isEmpty() && !maincategoryId.equals("null")) {
            mainCatRepo.findById(Long.parseLong(maincategoryId)).ifPresent(sub::setMainCategory);
        }
        if (pic != null && !pic.isEmpty()) sub.setPic(saveFile(pic));
        return repo.save(sub);
    }

    @Override
    @CacheEvict(value = {"subcategories", "products", "product"}, allEntries = true)
    public void delete(Long id) {
        repo.deleteById(id);
    }

    private String saveFile(MultipartFile file) throws IOException {
        String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path dir = Paths.get("uploads/subcategory");
        Files.createDirectories(dir);
        Files.copy(file.getInputStream(), dir.resolve(filename), StandardCopyOption.REPLACE_EXISTING);
        return "subcategory/" + filename;
    }
}
