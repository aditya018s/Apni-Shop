package com.apnishop.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "wishlist")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Wishlist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // linked to Product
    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;

    // linked to User
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}
