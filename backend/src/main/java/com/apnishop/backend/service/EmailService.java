package com.apnishop.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired(required = false)
    private JavaMailSender mailSender;

    public void sendOrderConfirmation(String toEmail, String orderId, Double amount) {
        if (mailSender == null || toEmail == null || toEmail.trim().isEmpty()) return;
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("noreply@apnishop.com");
            message.setTo(toEmail);
            message.setSubject("Order Confirmation - ApniShop");
            message.setText("Dear Customer,\n\nYour order #" + orderId + " for Rs. " + amount + " has been successfully placed.\n\nThank you for shopping with ApniShop!");
            mailSender.send(message);
        } catch (Exception ex) {
            System.err.println("Notice: Could not send order confirmation email: " + ex.getMessage());
        }
    }

    public void sendOrderStatusUpdate(String toEmail, Long orderId, String newStatus) {
        if (mailSender == null || toEmail == null || toEmail.trim().isEmpty()) return;
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("noreply@apnishop.com");
            message.setTo(toEmail);
            message.setSubject("Order #" + orderId + " Status Update - ApniShop");
            message.setText("Dear Customer,\n\nYour order #" + orderId + " status has been updated to: " + newStatus + ".\n\nThank you for shopping with ApniShop!");
            mailSender.send(message);
        } catch (Exception ex) {
            System.err.println("Notice: Could not send order update email: " + ex.getMessage());
        }
    }

    public void sendPasswordResetOtp(String toEmail, String otp) {
        System.out.println(">>> [PASSWORD RESET OTP] For " + toEmail + ": " + otp);
        if (mailSender == null || toEmail == null || toEmail.trim().isEmpty()) return;
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("noreply@apnishop.com");
            message.setTo(toEmail);
            message.setSubject("Password Reset OTP - ApniShop");
            message.setText("Dear Customer,\n\nYour OTP to reset your ApniShop account password is: " + otp + "\n\nThis OTP is valid for 15 minutes. If you did not request this, please ignore this email.\n\nBest regards,\nApniShop Team");
            mailSender.send(message);
        } catch (Exception ex) {
            System.err.println("Notice: Could not send password reset OTP email: " + ex.getMessage());
        }
    }
}
