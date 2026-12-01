package com.apnishop.backend.controller;

import com.apnishop.backend.dto.JwtResponse;
import com.apnishop.backend.dto.LoginRequest;
import com.apnishop.backend.entity.User;
import com.apnishop.backend.repository.UserRepository;
import com.apnishop.backend.security.JwtTokenProvider;
import com.apnishop.backend.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.Random;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Autowired
    private EmailService emailService;

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {
        String identifier = loginRequest.getEmail();
        if (identifier == null || identifier.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("result", 0, "msg", "Email or username is required"));
        }
        identifier = identifier.trim();

        final String lookupKey = identifier;
        User user = userRepository.findByEmail(lookupKey)
                .or(() -> userRepository.findByUsername(lookupKey))
                .or(() -> userRepository.findAll().stream()
                        .filter(u -> (u.getEmail() != null && u.getEmail().equalsIgnoreCase(lookupKey)) ||
                                     (u.getUsername() != null && u.getUsername().equalsIgnoreCase(lookupKey)))
                        .findFirst())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("result", 0, "msg", "Invalid Username Or Password"));
        }

        // Auto-upgrade legacy plain-text password if stored unhashed
        if (user.getPassword() != null &&
            !user.getPassword().startsWith("$2a$") &&
            !user.getPassword().startsWith("$2b$") &&
            !user.getPassword().startsWith("$2y$")) {
            if (user.getPassword().equals(loginRequest.getPassword())) {
                user.setPassword(passwordEncoder.encode(loginRequest.getPassword()));
                user = userRepository.save(user);
            }
        }

        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            user.getEmail(),
                            loginRequest.getPassword()
                    )
            );

            SecurityContextHolder.getContext().setAuthentication(authentication);

            String jwt = tokenProvider.generateToken(authentication);

            return ResponseEntity.ok(new JwtResponse(jwt, user));
        } catch (AuthenticationException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("result", 0, "msg", "Invalid Username Or Password"));
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User signUpRequest) {
        if (userRepository.existsByEmail(signUpRequest.getEmail())) {
            return ResponseEntity.badRequest().body(Map.of("result", 0, "msg", "Email is already registered!"));
        }

        if (signUpRequest.getUsername() != null && userRepository.existsByUsername(signUpRequest.getUsername())) {
            return ResponseEntity.badRequest().body(Map.of("result", 0, "msg", "Username is already taken!"));
        }

        User user = new User();
        user.setName(signUpRequest.getName());
        user.setUsername(signUpRequest.getUsername());
        user.setEmail(signUpRequest.getEmail());
        user.setPhone(signUpRequest.getPhone());
        user.setRole(signUpRequest.getRole() != null ? signUpRequest.getRole().toLowerCase() : "user");
        user.setStatus(true);
        user.setPassword(passwordEncoder.encode(signUpRequest.getPassword()));

        User saved = userRepository.save(user);

        return ResponseEntity.ok(Map.of("result", 1, "msg", "User registered successfully!", "data", saved));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        if (email == null || email.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("result", 0, "msg", "Please provide your registered email."));
        }

        User user = userRepository.findByEmail(email.trim()).orElse(null);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("result", 0, "msg", "No registered account found with this email."));
        }

        String otp = String.format("%06d", new Random().nextInt(999999));
        user.setResetOtp(otp);
        user.setResetOtpExpiry(LocalDateTime.now().plusMinutes(15));
        userRepository.save(user);

        emailService.sendPasswordResetOtp(user.getEmail(), otp);

        return ResponseEntity.ok(Map.of(
                "result", 1,
                "msg", "A 6-digit OTP has been sent to your email (valid for 15 minutes).",
                "debugOtp", otp
        ));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String otp = body.get("otp");
        String newPassword = body.get("newPassword");

        if (email == null || email.trim().isEmpty() ||
            otp == null || otp.trim().isEmpty() ||
            newPassword == null || newPassword.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("result", 0, "msg", "Email, OTP, and new password are required."));
        }

        if (newPassword.trim().length() < 6) {
            return ResponseEntity.badRequest().body(Map.of("result", 0, "msg", "New password must be at least 6 characters long."));
        }

        User user = userRepository.findByEmail(email.trim()).orElse(null);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("result", 0, "msg", "User not found."));
        }

        if (user.getResetOtp() == null ||
            !user.getResetOtp().equals(otp.trim()) ||
            user.getResetOtpExpiry() == null ||
            user.getResetOtpExpiry().isBefore(LocalDateTime.now())) {
            return ResponseEntity.badRequest().body(Map.of("result", 0, "msg", "Invalid or expired OTP. Please request a new one."));
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        user.setResetOtp(null);
        user.setResetOtpExpiry(null);
        userRepository.save(user);

        return ResponseEntity.ok(Map.of("result", 1, "msg", "Password reset successfully! You can now log in with your new password."));
    }
}
