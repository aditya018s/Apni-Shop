package com.apnishop.backend.service;

import com.apnishop.backend.entity.Wishlist;
import java.util.List;
import java.util.Map;

public interface WishlistService {
    List<Wishlist> getWishlist(Long userid);
    Wishlist addToWishlist(Map<String, Object> payload);
    void delete(Long id);
}
