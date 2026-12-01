package com.apnishop.backend.service;

import com.apnishop.backend.entity.Product;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;
import java.util.Optional;

public interface ProductService {
    List<Product> getAll();
    Optional<Product> getOne(Long id);
    Product create(String name, Double basePrice, Double discount, Double finalPrice, Boolean stock, Integer stockQuantity, Boolean status, String description, String subcategoryId, String brandId, List<String> color, List<String> size, List<MultipartFile> pic) throws IOException;
    Product update(Long id, String name, Double basePrice, Double discount, Double finalPrice, Boolean stock, Integer stockQuantity, Boolean status, String description, String subcategoryId, String brandId, List<String> color, List<String> size, List<MultipartFile> pic) throws IOException;
    void delete(Long id);
}
