package com.apnishop.backend.service;

import com.apnishop.backend.entity.Checkout;
import java.util.List;
import java.util.Map;

public interface CheckoutService {
    List<Checkout> getOrders(Long userid);
    Checkout placeOrder(Map<String, Object> payload);
    Checkout updateStatus(Long id, Map<String, String> payload);
    void delete(Long id);
}
