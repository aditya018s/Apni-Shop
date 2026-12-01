package com.apnishop.backend.controller;

import com.apnishop.backend.entity.Wishlist;
import com.apnishop.backend.service.WishlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/wishlist")
public class WishlistController {

    @Autowired
    private WishlistService service;

    // GET /wishlist?userid=1
    @GetMapping
    public List<Wishlist> getWishlist(@RequestParam(required = false) Long userid) {
        return service.getWishlist(userid);
    }

    @PostMapping
    public Wishlist addToWishlist(@RequestBody Map<String, Object> payload) {
        return service.addToWishlist(payload);
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        service.delete(id);
        return Map.of("result", 1, "msg", "Removed from wishlist");
    }
}
