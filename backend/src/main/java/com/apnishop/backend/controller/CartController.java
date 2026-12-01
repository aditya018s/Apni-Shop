package com.apnishop.backend.controller;

import com.apnishop.backend.entity.Cart;
import com.apnishop.backend.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/cart")
public class CartController {

    @Autowired
    private CartService service;

    // Get all cart items for a user: GET /cart?userid=1
    @GetMapping
    public List<Cart> getCart(@RequestParam(required = false) Long userid) {
        return service.getCart(userid);
    }

    // Add item to cart
    @PostMapping
    public Cart addToCart(@RequestBody Map<String, Object> payload) {
        return service.addToCart(payload);
    }

    // Update quantity
    @PutMapping("/{id}")
    public Cart update(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
        return service.update(id, payload);
    }

    // Remove item from cart
    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "Item removed from cart");
    }
}
