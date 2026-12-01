package com.apnishop.backend.controller;

import com.apnishop.backend.entity.Coupon;
import com.apnishop.backend.repository.CouponRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/coupon")
public class CouponController {

    @Autowired
    private CouponRepository repo;

    @PostConstruct
    public void initDefaultCoupons() {
        if (repo.count() == 0) {
            Coupon c1 = new Coupon(null, "APNI10", 10.0, 0.0, 500.0, true);
            Coupon c2 = new Coupon(null, "FLAT150", 0.0, 150.0, 1000.0, true);
            Coupon c3 = new Coupon(null, "WELCOME20", 20.0, 0.0, 2000.0, true);
            repo.saveAll(List.of(c1, c2, c3));
        }
    }

    @GetMapping
    public List<Coupon> getAll() {
        return repo.findAll();
    }

    @PostMapping("/apply")
    public ResponseEntity<?> applyCoupon(@RequestBody Map<String, Object> body) {
        String code = body.get("code") != null ? body.get("code").toString().trim() : "";
        double orderAmount = body.get("amount") != null ? Double.parseDouble(body.get("amount").toString()) : 0.0;

        if (code.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("valid", false, "msg", "Please enter a coupon code"));
        }

        Optional<Coupon> couponOpt = repo.findByCodeIgnoreCase(code);
        if (couponOpt.isEmpty() || !Boolean.TRUE.equals(couponOpt.get().getStatus())) {
            return ResponseEntity.badRequest().body(Map.of("valid", false, "msg", "Invalid or expired coupon code"));
        }

        Coupon coupon = couponOpt.get();
        if (coupon.getMinOrderAmount() != null && orderAmount < coupon.getMinOrderAmount()) {
            return ResponseEntity.badRequest().body(Map.of(
                    "valid", false,
                    "msg", "Minimum order amount of Rs. " + coupon.getMinOrderAmount() + " required for code " + coupon.getCode()
            ));
        }

        double discount = 0.0;
        if (coupon.getDiscountPercentage() != null && coupon.getDiscountPercentage() > 0) {
            discount = Math.round((orderAmount * coupon.getDiscountPercentage()) / 100.0);
        } else if (coupon.getFlatDiscount() != null && coupon.getFlatDiscount() > 0) {
            discount = coupon.getFlatDiscount();
        }

        discount = Math.min(discount, orderAmount);
        double finalAmount = Math.max(0, orderAmount - discount);

        return ResponseEntity.ok(Map.of(
                "valid", true,
                "code", coupon.getCode(),
                "discount", discount,
                "finalAmount", finalAmount,
                "msg", "Coupon " + coupon.getCode() + " applied! Saved Rs. " + discount
        ));
    }

    @PostMapping
    public Coupon create(@RequestBody Coupon coupon) {
        if (coupon.getStatus() == null) {
            coupon.setStatus(true);
        }
        return repo.save(coupon);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Coupon updated) {
        return repo.findById(id).map(coupon -> {
            if (updated.getCode() != null && !updated.getCode().trim().isEmpty()) {
                coupon.setCode(updated.getCode().trim().toUpperCase());
            }
            if (updated.getDiscountPercentage() != null) {
                coupon.setDiscountPercentage(updated.getDiscountPercentage());
            }
            if (updated.getFlatDiscount() != null) {
                coupon.setFlatDiscount(updated.getFlatDiscount());
            }
            if (updated.getMinOrderAmount() != null) {
                coupon.setMinOrderAmount(updated.getMinOrderAmount());
            }
            if (updated.getStatus() != null) {
                coupon.setStatus(updated.getStatus());
            }
            return ResponseEntity.ok(repo.save(coupon));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        repo.deleteById(id);
        return Map.of("result", 1, "msg", "Coupon deleted");
    }
}
