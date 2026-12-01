package com.apnishop.backend.entity;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Embeddable
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Address {
    private String name;
    private String phone;
    private String email;
    private String address;
    private String pin;
    private String city;
    private String state;
}
