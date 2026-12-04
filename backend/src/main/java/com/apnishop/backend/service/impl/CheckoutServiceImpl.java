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
    @Transactional(readOnly = true)
    public List<Checkout> getOrders(Long userid) {
        List<Checkout> orders = userid != null ? repo.findByUserId(userid) : repo.findAll();
        orders.forEach(o -> {
            if (o.getItems() != null) {
                o.getItems().forEach(item -> {
                    if (item.getProduct() != null) {
                        item.getProduct().getName();
                    }
                });
            }
        });
        return orders;
    }

    private String strVal(Map<?, ?> map, String key) {
        Object val = map.get(key);
        return val != null ? val.toString() : null;
    }

    private OrderItem buildOrderItem(Checkout order, Product p, int qty, String color, String size, Map<?, ?> fallbackMap) {
        OrderItem item = new OrderItem();
        item.setCheckout(order);
        item.setProduct(p);
        item.setQuantity(Math.max(1, qty));
        item.setColor(color);
        item.setSize(size);

        if (p != null) {
            item.setProductName(p.getName());
            double price = p.getFinalPrice() != null ? p.getFinalPrice() : (p.getBasePrice() != null ? p.getBasePrice() : 0.0);
            item.setPrice(price);
            item.setTotal(price * item.getQuantity());
            if (p.getPic() != null && !p.getPic().isEmpty()) {
                item.setPic(p.getPic().get(0));
            }
            if (p.getStockQuantity() != null) {
                int newQty = Math.max(0, p.getStockQuantity() - item.getQuantity());
                p.setStockQuantity(newQty);
                p.setStock(newQty > 0);
                productRepo.save(p);
            }
        } else if (fallbackMap != null) {
            item.setProductName(strVal(fallbackMap, "name"));
            double price = fallbackMap.get("price") != null ? Double.parseDouble(fallbackMap.get("price").toString()) : 0.0;
            item.setPrice(price);
            item.setTotal(price * item.getQuantity());
            item.setPic(strVal(fallbackMap, "pic"));
        }
        return item;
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

        if (payload.get("deliveryAddress") instanceof Map<?, ?> addr) {
            Address a = new Address();
            a.setName(strVal(addr, "name"));
            a.setPhone(strVal(addr, "phone"));
            a.setEmail(strVal(addr, "email"));
            a.setAddress(strVal(addr, "address"));
            a.setPin(strVal(addr, "pin"));
            a.setCity(strVal(addr, "city"));
            a.setState(strVal(addr, "state"));
            order.setDeliveryAddress(a);
        }

        List<Cart> cartItems = cartRepo.findByUserId(userId);
        List<OrderItem> orderItems = new ArrayList<>();
        double calculatedSubtotal = 0.0;

        if (!cartItems.isEmpty()) {
            for (Cart c : cartItems) {
                int qty = c.getQuantity() != null ? c.getQuantity() : 1;
                OrderItem item = buildOrderItem(order, c.getProduct(), qty, c.getColor(), c.getSize(), null);
                calculatedSubtotal += (item.getTotal() != null ? item.getTotal() : 0.0);
                orderItems.add(item);
            }
        } else if (payload.get("products") instanceof List<?> payloadProducts && !payloadProducts.isEmpty()) {
            for (Object obj : payloadProducts) {
                if (obj instanceof Map<?, ?> prodMap) {
                    Object pidObj = prodMap.get("productId") != null ? prodMap.get("productId") : prodMap.get("product");
                    Product p = null;
                    if (pidObj != null) {
                        try {
                            p = productRepo.findById(Long.parseLong(pidObj.toString())).orElse(null);
                        } catch (NumberFormatException ignored) {}
                    }
                    int qty = prodMap.get("qty") != null ? Integer.parseInt(prodMap.get("qty").toString())
                            : (prodMap.get("quantity") != null ? Integer.parseInt(prodMap.get("quantity").toString()) : 1);
                    OrderItem item = buildOrderItem(order, p, qty, strVal(prodMap, "color"), strVal(prodMap, "size"), prodMap);
                    calculatedSubtotal += (item.getTotal() != null ? item.getTotal() : 0.0);
                    orderItems.add(item);
                }
            }
        }

        if (orderItems.isEmpty()) {
            throw new IllegalArgumentException("Your cart is empty. Cannot place order without items.");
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
    @Transactional
    public Checkout updateStatus(Long id, Map<String, Object> payload) {
        Checkout order = repo.findById(id).orElseThrow();
        String newOrderStatus = strVal(payload, "orderStatus");
        if (newOrderStatus != null && !newOrderStatus.isBlank()) {
            order.setOrderStatus(newOrderStatus);
            try {
                String email = order.getDeliveryAddress() != null ? order.getDeliveryAddress().getEmail() : (order.getUser() != null ? order.getUser().getEmail() : null);
                if (email != null) {
                    emailService.sendOrderStatusUpdate(email, order.getId(), order.getOrderStatus());
                }
            } catch (Exception ignored) {}
        }
        String newPaymentStatus = strVal(payload, "paymentStatus");
        if (newPaymentStatus != null && !newPaymentStatus.isBlank()) {
            order.setPaymentStatus(newPaymentStatus);
        }
        Checkout saved = repo.save(order);
        if (saved.getItems() != null) {
            saved.getItems().forEach(item -> {
                if (item.getProduct() != null) {
                    item.getProduct().getName();
                }
            });
        }
        return saved;
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }
}
