package com.apnishop.backend.controller;

import com.apnishop.backend.entity.ProductReview;
import com.apnishop.backend.repository.ProductReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/reviews")
public class ProductReviewController {

    @Autowired
    private ProductReviewRepository reviewRepo;

    @GetMapping
    public List<ProductReview> getReviews(@RequestParam(required = false) Long productId,
                                          @RequestParam(required = false) Long userId) {
        if (productId != null) {
            return reviewRepo.findByProductId(productId);
        } else if (userId != null) {
            return reviewRepo.findByUserId(userId);
        }
        return reviewRepo.findAll();
    }

    @PostMapping
    public ResponseEntity<?> addOrUpdateReview(@RequestBody Map<String, Object> payload) {
        Object pIdVal = payload.get("productId") != null ? payload.get("productId") : payload.get("product");
        Object uIdVal = payload.get("userId") != null ? payload.get("userId") : payload.get("user");

        if (pIdVal == null || uIdVal == null) {
            return ResponseEntity.badRequest().body(Map.of("result", 0, "msg", "Product ID and User ID are required"));
        }

        Long productId = Long.parseLong(pIdVal.toString());
        Long userId = Long.parseLong(uIdVal.toString());
        String userName = payload.get("userName") != null ? payload.get("userName").toString() : "Customer";
        String comment = payload.get("message") != null ? payload.get("message").toString() : (payload.get("comment") != null ? payload.get("comment").toString() : "");
        int rating = payload.get("star") != null ? Integer.parseInt(payload.get("star").toString()) : (payload.get("rating") != null ? Integer.parseInt(payload.get("rating").toString()) : 5);

        Optional<ProductReview> existing = reviewRepo.findByProductIdAndUserId(productId, userId);
        ProductReview review;
        if (existing.isPresent()) {
            review = existing.get();
            review.setRating(rating);
            review.setComment(comment);
            review.setCreatedAt(LocalDateTime.now());
        } else {
            review = new ProductReview();
            review.setProductId(productId);
            review.setUserId(userId);
            review.setUserName(userName);
            review.setRating(rating);
            review.setComment(comment);
            review.setCreatedAt(LocalDateTime.now());
        }

        ProductReview saved = reviewRepo.save(review);
        return ResponseEntity.ok(Map.of("result", 1, "msg", "Review saved successfully", "data", saved));
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> deleteReview(@PathVariable Long id) {
        reviewRepo.deleteById(id);
        return Map.of("result", 1, "msg", "Review deleted");
    }
}
