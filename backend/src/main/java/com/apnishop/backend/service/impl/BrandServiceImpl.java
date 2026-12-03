package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.Brand;
import com.apnishop.backend.repository.BrandRepository;
import com.apnishop.backend.service.BrandService;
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
public class BrandServiceImpl implements BrandService {

    @Autowired
    private BrandRepository repo;

    @Override
    @Cacheable("brands")
    public List<Brand> getAll() {
        return repo.findAll();
    }

    @Override
    @CacheEvict(value = {"brands", "products", "product"}, allEntries = true)
    public Brand create(String name, String status, MultipartFile pic) throws IOException {
        Brand brand = new Brand();
        if (name != null) brand.setName(name);
        if (status != null) brand.setStatus(status.equals("true") || status.equals("1"));
        if (pic != null && !pic.isEmpty()) brand.setPic(saveFile(pic));
        return repo.save(brand);
    }

    @Override
    @CacheEvict(value = {"brands", "products", "product"}, allEntries = true)
    public Brand update(Long id, String name, String status, MultipartFile pic) throws IOException {
        Brand brand = repo.findById(id).orElse(new Brand());
        brand.setId(id);
        if (name != null) brand.setName(name);
        if (status != null) brand.setStatus(status.equals("true") || status.equals("1"));
        if (pic != null && !pic.isEmpty()) brand.setPic(saveFile(pic));
        return repo.save(brand);
    }

    @Override
    @CacheEvict(value = {"brands", "products", "product"}, allEntries = true)
    public void delete(Long id) {
        repo.deleteById(id);
    }

    private String saveFile(MultipartFile file) throws IOException {
        String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path dir = Paths.get("uploads/brand");
        Files.createDirectories(dir);
        Files.copy(file.getInputStream(), dir.resolve(filename), StandardCopyOption.REPLACE_EXISTING);
        return "brand/" + filename;
    }
}
