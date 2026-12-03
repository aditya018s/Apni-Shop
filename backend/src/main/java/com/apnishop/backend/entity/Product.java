package com.apnishop.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.Fetch;
import org.hibernate.annotations.FetchMode;

import java.util.List;

@Entity
@Table(name = "product")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private Double basePrice;
    private Double discount;
    private Double finalPrice;
    private Boolean stock;
    private Integer stockQuantity;
    private Boolean status;

    // multiple colors e.g. ["Red","Blue"]
    @ElementCollection
    @Fetch(FetchMode.SUBSELECT)
    @CollectionTable(name = "product_colors", joinColumns = @JoinColumn(name = "product_id"))
    @Column(name = "color")
    private List<String> color;

    // multiple sizes e.g. ["M","L","XL"]
    @ElementCollection
    @Fetch(FetchMode.SUBSELECT)
    @CollectionTable(name = "product_sizes", joinColumns = @JoinColumn(name = "product_id"))
    @Column(name = "size")
    private List<String> size;

    // multiple images
    @ElementCollection
    @Fetch(FetchMode.SUBSELECT)
    @CollectionTable(name = "product_pics", joinColumns = @JoinColumn(name = "product_id"))
    @Column(name = "pic")
    private List<String> pic;

    @Column(columnDefinition = "TEXT")
    private String description;

    // linked to SubCategory
    @ManyToOne
    @JoinColumn(name = "subcategory_id")
    private SubCategory subCategory;

    // linked to Brand
    @ManyToOne
    @JoinColumn(name = "brand_id")
    private Brand brand;
}
