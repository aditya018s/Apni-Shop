package com.apnishop.backend.security;

import com.apnishop.backend.entity.User;
import com.apnishop.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String identifier) throws UsernameNotFoundException {
        final String key = identifier != null ? identifier.trim() : "";
        User user = userRepository.findByEmail(key)
                .or(() -> userRepository.findByUsername(key))
                .or(() -> userRepository.findAll().stream()
                        .filter(u -> (u.getEmail() != null && u.getEmail().equalsIgnoreCase(key)) ||
                                     (u.getUsername() != null && u.getUsername().equalsIgnoreCase(key)))
                        .findFirst())
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email or username: " + identifier));
        
        return user; // User implements UserDetails
    }
}
