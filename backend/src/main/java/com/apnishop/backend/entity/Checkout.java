package com.apnishop.backend.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "checkout")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Checkout {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String paymentMode;    // "COD" or "Net Banking/Card/UPI"
    private String paymentStatus;  // "Pending", "Success", "Failed"
    private String orderStatus;    // "Order has been Placed", "Order Has been Packed", etc.
    private Double subtotal = 0.0;
    private Double shipping = 0.0;
    private Double totalAmount = 0.0;
    private LocalDateTime orderedAt = LocalDateTime.now();

    // delivery address snapshot (copy at time of order)
    @Embedded
    @AttributeOverrides({
        @AttributeOverride(name = "name",    column = @Column(name = "del_name")),
        @AttributeOverride(name = "phone",   column = @Column(name = "del_phone")),
        @AttributeOverride(name = "email",   column = @Column(name = "del_email")),
        @AttributeOverride(name = "address", column = @Column(name = "del_address")),
        @AttributeOverride(name = "pin",     column = @Column(name = "del_pin")),
        @AttributeOverride(name = "city",    column = @Column(name = "del_city")),
        @AttributeOverride(name = "state",   column = @Column(name = "del_state"))
    })
    private Address deliveryAddress;

    // linked to User
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    // items in this order
    @OneToMany(mappedBy = "checkout", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<OrderItem> items = new ArrayList<>();

    // Compatibility getters for frontend property names
    @JsonProperty("total")
    public Double getTotal() {
        return totalAmount != null ? totalAmount : 0.0;
    }

    @JsonProperty("date")
    public LocalDateTime getDate() {
        return orderedAt;
    }

    @JsonProperty("products")
    public List<OrderItem> getProducts() {
        return items;
    }
}
