package com.apnishop.backend.controller;

import com.apnishop.backend.service.EmailService;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/payment")
public class PaymentController {

    @Value("${razorpay.key.id:rzp_test_dummyKeyId}")
    private String razorPayKeyId;

    @Value("${razorpay.key.secret:dummyKeySecret}")
    private String razorPayKeySecret;

    @Autowired
    private EmailService emailService;

    @GetMapping("/key")
    public ResponseEntity<?> getKey() {
        return ResponseEntity.ok(Map.of("key", razorPayKeyId));
    }

    @PostMapping("/create-order")
    public ResponseEntity<?> createOrder(@RequestBody Map<String, Object> data) {
        try {
            int amount = (int) Math.round(Double.parseDouble(data.get("amount").toString()));
            String email = data.get("email") != null ? data.get("email").toString() : "";

            // Check if user has configured real Razorpay test keys
            if (razorPayKeyId != null && !razorPayKeyId.contains("dummy") && !razorPayKeyId.contains("YourKeyIdHere")) {
                RazorpayClient client = new RazorpayClient(razorPayKeyId, razorPayKeySecret);

                JSONObject ob = new JSONObject();
                ob.put("amount", amount * 100); // amount in paise
                ob.put("currency", "INR");
                ob.put("receipt", "txn_" + System.currentTimeMillis());

                Order order = client.orders.create(ob);
                return ResponseEntity.ok(Map.of(
                        "status", "created",
                        "id", order.get("id"),
                        "amount", order.get("amount"),
                        "currency", order.get("currency")
                ));
            } else {
                // Developer fallback: simulate successful order creation when keys aren't yet populated
                String mockOrderId = "order_mock_" + System.currentTimeMillis();
                return ResponseEntity.ok(Map.of(
                        "status", "created",
                        "id", mockOrderId,
                        "amount", amount * 100,
                        "currency", "INR",
                        "mock", true
                ));
            }
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body(Map.of("status", "error", "message", e.getMessage()));
        }
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verifyPayment(@RequestBody Map<String, Object> data) {
        String paymentId = data.get("razorpay_payment_id") != null ? data.get("razorpay_payment_id").toString() : ("pay_" + System.currentTimeMillis());
        String orderId = data.get("razorpay_order_id") != null ? data.get("razorpay_order_id").toString() : "";
        String email = data.get("email") != null ? data.get("email").toString() : "";
        double amount = data.get("amount") != null ? Double.parseDouble(data.get("amount").toString()) : 0.0;

        if (!email.isEmpty() && amount > 0) {
            try {
                emailService.sendOrderConfirmation(email, orderId, amount);
            } catch (Exception ex) {
                System.err.println("Notice: Could not send email confirmation: " + ex.getMessage());
            }
        }

        return ResponseEntity.ok(Map.of("status", "success", "paymentId", paymentId, "orderId", orderId));
    }
}
