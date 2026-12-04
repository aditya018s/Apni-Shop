package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.User;
import com.apnishop.backend.repository.UserRepository;
import com.apnishop.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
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
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository repo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public List<User> getAll() {
        return repo.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<User> getOne(Long id) {
        return repo.findById(id);
    }

    @Override
    public Map<String, Object> register(User user) {
        if (repo.existsByEmail(user.getEmail())) {
            return Map.of("result", 0, "msg", "Email already registered");
        }
        if (user.getPassword() != null && !user.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(user.getPassword()));
        }
        user.setRole(user.getRole() == null ? "user" : user.getRole().toLowerCase());
        user.setStatus(true);
        User saved = repo.save(user);
        return Map.of("result", 1, "msg", "Registered successfully", "data", saved);
    }

    @Override
    public Map<String, Object> login(Map<String, String> credentials) {
        String identifier = credentials.get("email");
        String password = credentials.get("password");

        Optional<User> userOpt = repo.findByEmail(identifier).or(() -> repo.findByUsername(identifier));
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            boolean match = passwordEncoder.matches(password, user.getPassword()) || password.equals(user.getPassword());
            if (match) {
                return Map.of(
                    "result", 1,
                    "msg", "Login successful",
                    "userid", user.getId(),
                    "role", user.getRole(),
                    "name", user.getName(),
                    "data", user
                );
            }
        }
        return Map.of("result", 0, "msg", "Invalid email or password");
    }

    @Override
    @Transactional
    public Map<String, Object> update(Long id, String name, String phone, String password, MultipartFile pic, User body) throws IOException {
        User user = repo.findById(id).orElseThrow();
        if (body != null) {
            if (body.getEmail() != null && !body.getEmail().equalsIgnoreCase(user.getEmail())) {
                if (repo.existsByEmail(body.getEmail())) {
                    return Map.of("result", 0, "msg", "Email Address Already Taken");
                }
                user.setEmail(body.getEmail());
            }
            if (body.getUsername() != null && !body.getUsername().equalsIgnoreCase(user.getUsername())) {
                if (repo.existsByUsername(body.getUsername())) {
                    return Map.of("result", 0, "msg", "Username Already Taken");
                }
                user.setUsername(body.getUsername());
            }
            if (body.getName() != null) user.setName(body.getName());
            if (body.getPhone() != null) user.setPhone(body.getPhone());
            if (body.getPassword() != null && !body.getPassword().isEmpty()) {
                user.setPassword(passwordEncoder.encode(body.getPassword()));
            }
            if (body.getAddress() != null) {
                if (user.getAddress() == null) {
                    user.setAddress(new ArrayList<>(body.getAddress()));
                } else {
                    user.getAddress().clear();
                    user.getAddress().addAll(body.getAddress());
                }
            }
            if (body.getStatus() != null) user.setStatus(body.getStatus());
            if (body.getRole() != null) user.setRole(body.getRole().toLowerCase());
        } else {
            if (name != null) user.setName(name);
            if (phone != null) user.setPhone(phone);
            if (password != null && !password.isEmpty()) {
                user.setPassword(passwordEncoder.encode(password));
            }
            if (pic != null && !pic.isEmpty()) {
                String filename = UUID.randomUUID() + "_" + pic.getOriginalFilename();
                Path dir = Paths.get("uploads/user");
                Files.createDirectories(dir);
                Files.copy(pic.getInputStream(), dir.resolve(filename), StandardCopyOption.REPLACE_EXISTING);
                user.setPic("user/" + filename);
            }
        }
        User saved = repo.save(user);
        return Map.of("result", 1, "msg", "Profile updated", "data", saved);
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }
}
