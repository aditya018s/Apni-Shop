package com.apnishop.backend.controller;

import com.apnishop.backend.entity.Checkout;
import com.apnishop.backend.service.CheckoutService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/checkout")
public class CheckoutController {

    @Autowired
    private CheckoutService service;

    // GET /checkout?userid=1 (user's orders) or just /checkout (admin: all orders)
    @GetMapping
    public List<Checkout> getOrders(@RequestParam(required = false) Long userid) {
        return service.getOrders(userid);
    }

    // Place order
    @PostMapping
    public ResponseEntity<?> placeOrder(@RequestBody Map<String, Object> payload) {
        try {
            return ResponseEntity.ok(service.placeOrder(payload));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("result", 0, "msg", e.getMessage()));
        }
    }

    // Admin: update order status
    @PutMapping("/{id}")
    public Checkout updateStatus(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
        return service.updateStatus(id, payload);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "Order deleted");
    }
}
