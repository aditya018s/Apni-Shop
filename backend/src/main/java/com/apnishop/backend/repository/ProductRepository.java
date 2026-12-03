package com.apnishop.backend.repository;

import com.apnishop.backend.entity.Product;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    @Override
    @EntityGraph(attributePaths = {"brand", "subCategory", "subCategory.mainCategory"})
    List<Product> findAll();

    @Override
    @EntityGraph(attributePaths = {"brand", "subCategory", "subCategory.mainCategory"})
    Optional<Product> findById(Long id);

    List<Product> findByStatus(Boolean status);
    List<Product> findBySubCategoryId(Long subCategoryId);
    List<Product> findByBrandId(Long brandId);
    List<Product> findByNameContainingIgnoreCase(String name);
}
