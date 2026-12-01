package com.apnishop.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "cart")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Cart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer quantity;
    private String color;
    private String size;

    // linked to Product
    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;

    // linked to User
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}
