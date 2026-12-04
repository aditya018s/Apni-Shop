package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.Product;
import com.apnishop.backend.repository.BrandRepository;
import com.apnishop.backend.repository.ProductRepository;
import com.apnishop.backend.repository.SubCategoryRepository;
import com.apnishop.backend.service.ProductService;
import org.hibernate.Hibernate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.cache.annotation.Caching;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class ProductServiceImpl implements ProductService {

    @Autowired private ProductRepository repo;
    @Autowired private SubCategoryRepository subCatRepo;
    @Autowired private BrandRepository brandRepo;

    @Override
    @Transactional(readOnly = true)
    @Cacheable("products")
    public List<Product> getAll() {
        List<Product> list = repo.findAll();
        list.forEach(p -> {
            Hibernate.initialize(p.getColor());
            Hibernate.initialize(p.getSize());
            Hibernate.initialize(p.getPic());
        });
        return list;
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "product", key = "#id")
    public Optional<Product> getOne(Long id) {
        Optional<Product> opt = repo.findById(id);
        opt.ifPresent(p -> {
            Hibernate.initialize(p.getColor());
            Hibernate.initialize(p.getSize());
            Hibernate.initialize(p.getPic());
        });
        return opt;
    }

    private Long parseId(String val) {
        if (val == null || val.isBlank()) return null;
        try {
            return Long.parseLong(val.trim());
        } catch (NumberFormatException e) {
            return null;
        }
    }

    @Override
    @Caching(evict = {
        @CacheEvict(value = "products", allEntries = true),
        @CacheEvict(value = "product", allEntries = true)
    })
    public Product create(String name, Double basePrice, Double discount, Double finalPrice, Boolean stock, Integer stockQuantity, Boolean status, String description, String subcategoryId, String brandId, List<String> color, List<String> size, List<MultipartFile> pic) throws IOException {
        Product p = new Product();
        if (name != null) p.setName(name);
        if (basePrice != null) p.setBasePrice(basePrice);
        if (discount != null) p.setDiscount(discount);
        if (finalPrice != null) p.setFinalPrice(finalPrice);
        if (stock != null) p.setStock(stock);
        if (stockQuantity != null) p.setStockQuantity(stockQuantity);
        if (status != null) p.setStatus(status);
        if (description != null) p.setDescription(description);
        p.setColor(color != null ? color : new ArrayList<>());
        p.setSize(size != null ? size : new ArrayList<>());

        Long parsedSubId = parseId(subcategoryId);
        if (parsedSubId != null)
            subCatRepo.findById(parsedSubId).ifPresent(p::setSubCategory);
        Long parsedBrandId = parseId(brandId);
        if (parsedBrandId != null)
            brandRepo.findById(parsedBrandId).ifPresent(p::setBrand);

        List<String> picPaths = new ArrayList<>();
        if (pic != null) {
            for (MultipartFile f : pic) {
                if (!f.isEmpty()) picPaths.add(saveFile(f));
            }
        }
        p.setPic(picPaths);

        return repo.save(p);
    }

    @Override
    @Caching(evict = {
        @CacheEvict(value = "products", allEntries = true),
        @CacheEvict(value = "product", allEntries = true)
    })
    public Product update(Long id, String name, Double basePrice, Double discount, Double finalPrice, Boolean stock, Integer stockQuantity, Boolean status, String description, String subcategoryId, String brandId, List<String> color, List<String> size, List<MultipartFile> pic) throws IOException {
        Product p = repo.findById(id).orElse(new Product());
        p.setId(id);
        if (name != null) p.setName(name);
        if (basePrice != null) p.setBasePrice(basePrice);
        if (discount != null) p.setDiscount(discount);
        if (finalPrice != null) p.setFinalPrice(finalPrice);
        if (stock != null) p.setStock(stock);
        if (stockQuantity != null) p.setStockQuantity(stockQuantity);
        if (status != null) p.setStatus(status);
        if (description != null) p.setDescription(description);
        if (color != null) p.setColor(color);
        if (size != null) p.setSize(size);
        Long parsedSubId = parseId(subcategoryId);
        if (parsedSubId != null)
            subCatRepo.findById(parsedSubId).ifPresent(p::setSubCategory);
        Long parsedBrandId = parseId(brandId);
        if (parsedBrandId != null)
            brandRepo.findById(parsedBrandId).ifPresent(p::setBrand);

        if (pic != null && !pic.isEmpty()) {
            List<String> picPaths = new ArrayList<>();
            for (MultipartFile f : pic) {
                if (!f.isEmpty()) picPaths.add(saveFile(f));
            }
            p.setPic(picPaths);
        }

        return repo.save(p);
    }

    @Override
    @Caching(evict = {
        @CacheEvict(value = "products", allEntries = true),
        @CacheEvict(value = "product", allEntries = true)
    })
    public void delete(Long id) {
        repo.deleteById(id);
    }

    private String saveFile(MultipartFile file) throws IOException {
        String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path dir = Paths.get("uploads/product");
        Files.createDirectories(dir);
        Files.copy(file.getInputStream(), dir.resolve(filename), StandardCopyOption.REPLACE_EXISTING);
        return "product/" + filename;
    }
}
