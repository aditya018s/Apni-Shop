package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.Cart;
import com.apnishop.backend.entity.Product;
import com.apnishop.backend.entity.User;
import com.apnishop.backend.repository.CartRepository;
import com.apnishop.backend.repository.ProductRepository;
import com.apnishop.backend.repository.UserRepository;
import com.apnishop.backend.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;

@Service
public class CartServiceImpl implements CartService {

    @Autowired private CartRepository repo;
    @Autowired private ProductRepository productRepo;
    @Autowired private UserRepository userRepo;

    @Override
    public List<Cart> getCart(Long userid) {
        if (userid != null) return repo.findByUserId(userid);
        return repo.findAll();
    }

    @Override
    public Cart addToCart(Map<String, Object> payload) {
        Object userVal = payload.get("user") != null ? payload.get("user") : payload.get("userId");
        Object productVal = payload.get("product") != null ? payload.get("product") : payload.get("productId");

        if (userVal == null || productVal == null) {
            throw new IllegalArgumentException("User ID and Product ID are required");
        }

        Long userId = Long.parseLong(userVal.toString());
        Long productId = Long.parseLong(productVal.toString());
        int qty = payload.get("qty") != null ? Integer.parseInt(payload.get("qty").toString()) : 1;
        String color = payload.get("color") != null ? payload.get("color").toString() : "";
        String size = payload.get("size") != null ? payload.get("size").toString() : "";

        // Check if item already exists in user's cart with same color and size
        List<Cart> userCart = repo.findByUserId(userId);
        for (Cart c : userCart) {
            if (c.getProduct() != null && c.getProduct().getId().equals(productId)
                    && Objects.equals(c.getColor(), color)
                    && Objects.equals(c.getSize(), size)) {
                c.setQuantity(c.getQuantity() + qty);
                return repo.save(c);
            }
        }

        Cart cart = new Cart();
        cart.setQuantity(qty);
        cart.setColor(color);
        cart.setSize(size);

        Optional<Product> prod = productRepo.findById(productId);
        Optional<User> u = userRepo.findById(userId);

        prod.ifPresent(cart::setProduct);
        u.ifPresent(cart::setUser);

        return repo.save(cart);
    }

    @Override
    public Cart update(Long id, Map<String, Object> payload) {
        Cart cart = repo.findById(id).orElseThrow();
        if (payload.get("qty") != null) {
            int qty = Integer.parseInt(payload.get("qty").toString());
            cart.setQuantity(qty);
        }
        return repo.save(cart);
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }
}
