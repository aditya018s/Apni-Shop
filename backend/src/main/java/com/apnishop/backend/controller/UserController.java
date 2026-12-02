package com.apnishop.backend.controller;

import com.apnishop.backend.entity.User;
import com.apnishop.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService service;

    private boolean isAdminOrOwner(Authentication auth, Long targetId) {
        if (auth == null || !auth.isAuthenticated()) return false;
        boolean isAdmin = auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN") || a.getAuthority().equals("ROLE_SUPERADMIN"));
        if (isAdmin) return true;
        if (auth.getPrincipal() instanceof User currentUser) {
            return currentUser.getId() != null && currentUser.getId().equals(targetId);
        }
        return false;
    }

    private boolean isAdmin(Authentication auth) {
        return auth != null && auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN") || a.getAuthority().equals("ROLE_SUPERADMIN"));
    }

    // Admin: get all users
    @GetMapping
    public List<User> getAll() {
        return service.getAll();
    }

    // Get single user by id (owner or admin only)
    @GetMapping("/{id}")
    public ResponseEntity<?> getOne(@PathVariable Long id, Authentication auth) {
        if (!isAdminOrOwner(auth, id)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("result", 0, "msg", "Access denied"));
        }
        return service.getOne(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Admin create user
    @PostMapping
    public Map<String, Object> register(@RequestBody User user) {
        return service.register(user);
    }

    // Update profile (owner or admin only)
    @PutMapping("/{id}")
    public ResponseEntity<?> update(
            @PathVariable Long id,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String phone,
            @RequestParam(required = false) String password,
            @RequestParam(required = false) MultipartFile pic,
            @RequestBody(required = false) User body,
            Authentication auth) throws IOException {
        if (!isAdminOrOwner(auth, id)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("result", 0, "msg", "Access denied"));
        }
        if (body != null && !isAdmin(auth)) {
            // Non-admins cannot escalate their own role or status
            body.setRole(null);
            body.setStatus(null);
        }
        return ResponseEntity.ok(service.update(id, name, phone, password, pic, body));
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "User deleted");
    }
}
