package com.apnishop.backend.controller;

import com.apnishop.backend.entity.Product;
import com.apnishop.backend.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/product")
public class ProductController {

    @Autowired
    private ProductService service;

    @GetMapping
    public List<Product> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Optional<Product> getOne(@PathVariable Long id) {
        return service.getOne(id);
    }

    @PostMapping
    public Product create(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) Double basePrice,
            @RequestParam(required = false) Double discount,
            @RequestParam(required = false) Double finalPrice,
            @RequestParam(required = false) Boolean stock,
            @RequestParam(required = false) Integer stockQuantity,
            @RequestParam(required = false) Boolean status,
            @RequestParam(required = false) String description,
            @RequestParam(required = false) String subcategoryId,
            @RequestParam(required = false) String brandId,
            @RequestParam(required = false) List<String> color,
            @RequestParam(required = false) List<String> size,
            @RequestParam(required = false) List<MultipartFile> pic) throws IOException {
        return service.create(name, basePrice, discount, finalPrice, stock, stockQuantity, status, description, subcategoryId, brandId, color, size, pic);
    }

    @PutMapping( "/{id}")
    public Product update(
            @PathVariable Long id,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) Double basePrice,
            @RequestParam(required = false) Double discount,
            @RequestParam(required = false) Double finalPrice,
            @RequestParam(required = false) Boolean stock,
            @RequestParam(required = false) Integer stockQuantity,
            @RequestParam(required = false) Boolean status,
            @RequestParam(required = false) String description,
            @RequestParam(required = false) String subcategoryId,
            @RequestParam(required = false) String brandId,
            @RequestParam(required = false) List<String> color,
            @RequestParam(required = false) List<String> size,
            @RequestParam(required = false) List<MultipartFile> pic) throws IOException {
        return service.update(id, name, basePrice, discount, finalPrice, stock, stockQuantity, status, description, subcategoryId, brandId, color, size, pic);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "Product deleted");
    }
}
