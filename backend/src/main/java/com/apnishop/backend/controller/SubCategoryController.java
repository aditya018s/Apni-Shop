package com.apnishop.backend.controller;

import com.apnishop.backend.entity.SubCategory;
import com.apnishop.backend.service.SubCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/subcategory")
public class SubCategoryController {

    @Autowired
    private SubCategoryService service;

    @GetMapping
    public List<SubCategory> getAll() {
        return service.getAll();
    }

    @PostMapping
    public SubCategory create(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String maincategoryId,
            @RequestParam(required = false) MultipartFile pic) throws IOException {
        return service.create(name, status, maincategoryId, pic);
    }

    @PutMapping("/{id}")
    public SubCategory update(
            @PathVariable Long id,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String maincategoryId,
            @RequestParam(required = false) MultipartFile pic) throws IOException {
        return service.update(id, name, status, maincategoryId, pic);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "SubCategory deleted");
    }
}
