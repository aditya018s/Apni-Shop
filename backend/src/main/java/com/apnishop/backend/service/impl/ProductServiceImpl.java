package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.Product;
import com.apnishop.backend.repository.BrandRepository;
import com.apnishop.backend.repository.ProductRepository;
import com.apnishop.backend.repository.SubCategoryRepository;
import com.apnishop.backend.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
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
    public List<Product> getAll() {
        return repo.findAll();
    }

    @Override
    public Optional<Product> getOne(Long id) {
        return repo.findById(id);
    }

    @Override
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

        if (subcategoryId != null)
            subCatRepo.findById(Long.parseLong(subcategoryId)).ifPresent(p::setSubCategory);
        if (brandId != null)
            brandRepo.findById(Long.parseLong(brandId)).ifPresent(p::setBrand);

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
        if (subcategoryId != null)
            subCatRepo.findById(Long.parseLong(subcategoryId)).ifPresent(p::setSubCategory);
        if (brandId != null)
            brandRepo.findById(Long.parseLong(brandId)).ifPresent(p::setBrand);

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
