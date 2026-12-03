package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.Address;
import com.apnishop.backend.entity.Cart;
import com.apnishop.backend.entity.Checkout;
import com.apnishop.backend.entity.OrderItem;
import com.apnishop.backend.entity.Product;
import com.apnishop.backend.repository.CartRepository;
import com.apnishop.backend.repository.CheckoutRepository;
import com.apnishop.backend.repository.ProductRepository;
import com.apnishop.backend.repository.UserRepository;
import com.apnishop.backend.service.CheckoutService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Caching;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class CheckoutServiceImpl implements CheckoutService {

    @Autowired private CheckoutRepository repo;
    @Autowired private UserRepository userRepo;
    @Autowired private CartRepository cartRepo;
    @Autowired private ProductRepository productRepo;
    @Autowired private com.apnishop.backend.service.EmailService emailService;

    @Override
    public List<Checkout> getOrders(Long userid) {
        if (userid != null) return repo.findByUserId(userid);
        return repo.findAll();
    }

    @Override
    @Transactional
    @Caching(evict = {
        @CacheEvict(value = "products", allEntries = true),
        @CacheEvict(value = "product", allEntries = true)
    })
    public Checkout placeOrder(Map<String, Object> payload) {
        Checkout order = new Checkout();

        String paymentMode = payload.get("paymentMode") != null ? payload.get("paymentMode").toString() : "COD";
        order.setPaymentMode(paymentMode);
        order.setPaymentStatus(payload.get("paymentStatus") != null ? payload.get("paymentStatus").toString() : "Pending");
        order.setOrderStatus(payload.get("orderStatus") != null ? payload.get("orderStatus").toString() : "Order has been Placed");
        order.setOrderedAt(LocalDateTime.now());

        Object userVal = payload.get("userId") != null ? payload.get("userId") : payload.get("user");
        if (userVal == null) {
            throw new IllegalArgumentException("User ID is required to place an order.");
        }
        Long userId = Long.parseLong(userVal.toString());
        userRepo.findById(userId).ifPresent(order::setUser);

        if (payload.get("deliveryAddress") != null) {
            @SuppressWarnings("unchecked")
            Map<String, String> addr = (Map<String, String>) payload.get("deliveryAddress");
            Address a = new Address();
            a.setName(addr.get("name"));
            a.setPhone(addr.get("phone"));
            a.setEmail(addr.get("email"));
            a.setAddress(addr.get("address"));
            a.setPin(addr.get("pin"));
            a.setCity(addr.get("city"));
            a.setState(addr.get("state"));
            order.setDeliveryAddress(a);
        }

        List<Cart> cartItems = cartRepo.findByUserId(userId);
        List<OrderItem> orderItems = new ArrayList<>();
        double calculatedSubtotal = 0.0;

        for (Cart c : cartItems) {
            OrderItem item = new OrderItem();
            item.setProduct(c.getProduct());
            item.setQuantity(c.getQuantity());
            item.setColor(c.getColor());
            item.setSize(c.getSize());

            if (c.getProduct() != null) {
                Product p = c.getProduct();
                item.setProductName(p.getName());
                double price = p.getFinalPrice() != null ? p.getFinalPrice() : (p.getBasePrice() != null ? p.getBasePrice() : 0.0);
                item.setPrice(price);
                double total = price * c.getQuantity();
                item.setTotal(total);
                calculatedSubtotal += total;

                if (p.getPic() != null && !p.getPic().isEmpty()) {
                    item.setPic(p.getPic().get(0));
                }

                // Safely deduct inventory stock
                if (p.getStockQuantity() != null) {
                    int newQty = Math.max(0, p.getStockQuantity() - c.getQuantity());
                    p.setStockQuantity(newQty);
                    p.setStock(newQty > 0);
                    productRepo.save(p);
                }
            }
            orderItems.add(item);
        }

        order.setItems(orderItems);

        double subtotal = payload.get("subtotal") != null ? Double.parseDouble(payload.get("subtotal").toString()) : calculatedSubtotal;
        double shipping = payload.get("shipping") != null ? Double.parseDouble(payload.get("shipping").toString()) : (calculatedSubtotal > 0 && calculatedSubtotal < 1000 ? 150.0 : 0.0);
        double total = payload.get("total") != null ? Double.parseDouble(payload.get("total").toString()) : (subtotal + shipping);

        order.setSubtotal(subtotal);
        order.setShipping(shipping);
        order.setTotalAmount(total);

        Checkout saved = repo.save(order);

        // Send order confirmation email if customer email exists
        try {
            String customerEmail = null;
            if (order.getDeliveryAddress() != null && order.getDeliveryAddress().getEmail() != null) {
                customerEmail = order.getDeliveryAddress().getEmail();
            } else if (order.getUser() != null) {
                customerEmail = order.getUser().getEmail();
            }
            if (customerEmail != null) {
                emailService.sendOrderConfirmation(customerEmail, String.valueOf(saved.getId()), saved.getTotalAmount());
            }
        } catch (Exception ignored) {}

        // Delete active cart items now that order items snapshot is stored
        cartRepo.deleteByUserId(userId);

        return saved;
    }

    @Override
    public Checkout updateStatus(Long id, Map<String, String> payload) {
        Checkout order = repo.findById(id).orElseThrow();
        if (payload.get("orderStatus") != null) {
            order.setOrderStatus(payload.get("orderStatus"));
            try {
                String email = order.getDeliveryAddress() != null ? order.getDeliveryAddress().getEmail() : (order.getUser() != null ? order.getUser().getEmail() : null);
                if (email != null) {
                    emailService.sendOrderStatusUpdate(email, order.getId(), order.getOrderStatus());
                }
            } catch (Exception ignored) {}
        }
        if (payload.get("paymentStatus") != null) {
            order.setPaymentStatus(payload.get("paymentStatus"));
        }
        return repo.save(order);
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }
}
