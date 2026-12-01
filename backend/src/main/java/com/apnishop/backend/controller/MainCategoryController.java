package com.apnishop.backend.controller;

import com.apnishop.backend.entity.MainCategory;
import com.apnishop.backend.service.MainCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/maincategory")
public class MainCategoryController {

    @Autowired
    private MainCategoryService service;

    @GetMapping
    public List<MainCategory> getAll() {
        return service.getAll();
    }

    @PostMapping
    public MainCategory create(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) MultipartFile pic) throws IOException {
        return service.create(name, status, pic);
    }

    @PutMapping("/{id}")
    public MainCategory update(
            @PathVariable Long id,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) MultipartFile pic) throws IOException {
        return service.update(id, name, status, pic);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "MainCategory deleted");
    }
}