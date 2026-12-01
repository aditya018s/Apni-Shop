package com.apnishop.backend.controller;

import com.apnishop.backend.entity.User;
import com.apnishop.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService service;

    // Admin: get all users
    @GetMapping
    public List<User> getAll() {
        return service.getAll();
    }

    // Get single user by id (used in CheckoutPage for addresses)
    @GetMapping("/{id}")
    public Optional<User> getOne(@PathVariable Long id) {
        return service.getOne(id);
    }

    // Register / Signup
    @PostMapping
    public Map<String, Object> register(@RequestBody User user) {
        return service.register(user);
    }

    // Login
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> credentials) {
        return service.login(credentials);
    }

    // Update profile
    @PutMapping("/{id}")
    public Map<String, Object> update(
            @PathVariable Long id,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String phone,
            @RequestParam(required = false) String password,
            @RequestParam(required = false) MultipartFile pic,
            @RequestBody(required = false) User body) throws IOException {
        return service.update(id, name, phone, password, pic, body);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "User deleted");
    }
}
