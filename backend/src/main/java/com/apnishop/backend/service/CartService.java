package com.apnishop.backend.service;

import com.apnishop.backend.entity.Cart;
import java.util.List;
import java.util.Map;

public interface CartService {
    List<Cart> getCart(Long userid);
    Cart addToCart(Map<String, Object> payload);
    Cart update(Long id, Map<String, Object> payload);
    void delete(Long id);
}
