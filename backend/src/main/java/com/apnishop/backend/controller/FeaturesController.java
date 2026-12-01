package com.apnishop.backend.controller;

import com.apnishop.backend.entity.Features;
import com.apnishop.backend.service.FeaturesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/features")
public class FeaturesController {

    @Autowired
    private FeaturesService service;

    @GetMapping
    public List<Features> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Features create(@RequestBody Features features) {
        return service.create(features);
    }

    @PutMapping( "/{id}")
    public Features update(@PathVariable Long id, @RequestBody Features features) {
        return service.update(id, features);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "Feature deleted");
    }
}
