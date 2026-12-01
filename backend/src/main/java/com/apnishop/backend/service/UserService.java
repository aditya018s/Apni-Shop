package com.apnishop.backend.service;

import com.apnishop.backend.entity.User;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Optional;

public interface UserService {
    List<User> getAll();
    Optional<User> getOne(Long id);
    Map<String, Object> register(User user);
    Map<String, Object> login(Map<String, String> credentials);
    Map<String, Object> update(Long id, String name, String phone, String password, MultipartFile pic, User body) throws IOException;
    void delete(Long id);
}
