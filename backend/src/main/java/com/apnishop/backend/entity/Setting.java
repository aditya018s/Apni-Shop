package com.apnishop.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "setting")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Setting {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String siteName;
    private String address;
    private String email;
    private String phone;
    private String whatsapp;
    private String map1;
    private String map2;
    private String facebook;
    private String twitter;
    private String linkedin;
    private String instagram;
    private String youtube;

    @Column(columnDefinition = "TEXT")
    private String privacyPolicy;

    @Column(columnDefinition = "TEXT")
    private String termsCondition;

    @Column(columnDefinition = "TEXT")
    private String refundPolicy;
}
