package com.apnishop.backend.controller;

import com.apnishop.backend.entity.Setting;
import com.apnishop.backend.service.SettingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/setting")
public class SettingController {

    @Autowired
    private SettingService service;

    @GetMapping
    public List<Setting> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Setting create(@RequestBody Setting setting) {
        return service.create(setting);
    }

    @PutMapping("/{id}")
    public Setting update(@PathVariable Long id, @RequestBody Setting setting) {
        return service.update(id, setting);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "Setting deleted");
    }
}
