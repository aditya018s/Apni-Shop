package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.Wishlist;
import com.apnishop.backend.repository.ProductRepository;
import com.apnishop.backend.repository.UserRepository;
import com.apnishop.backend.repository.WishlistRepository;
import com.apnishop.backend.service.WishlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class WishlistServiceImpl implements WishlistService {

    @Autowired private WishlistRepository repo;
    @Autowired private ProductRepository productRepo;
    @Autowired private UserRepository userRepo;

    @Override
    public List<Wishlist> getWishlist(Long userid) {
        if (userid != null) return repo.findByUserId(userid);
        return repo.findAll();
    }

    @Override
    public Wishlist addToWishlist(Map<String, Object> payload) {
        Object userVal = payload.get("userId") != null ? payload.get("userId") : payload.get("user");
        Object productVal = payload.get("productId") != null ? payload.get("productId") : payload.get("product");

        if (userVal == null || productVal == null) {
            throw new IllegalArgumentException("User ID and Product ID are required");
        }

        Long userId = Long.parseLong(userVal.toString());
        Long productId = Long.parseLong(productVal.toString());

        // Check if item already exists in wishlist for this user
        List<Wishlist> existing = repo.findByUserId(userId);
        for (Wishlist w : existing) {
            if (w.getProduct() != null && w.getProduct().getId().equals(productId)) {
                return w;
            }
        }

        Wishlist w = new Wishlist();
        productRepo.findById(productId).ifPresent(w::setProduct);
        userRepo.findById(userId).ifPresent(w::setUser);
        return repo.save(w);
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }
}
