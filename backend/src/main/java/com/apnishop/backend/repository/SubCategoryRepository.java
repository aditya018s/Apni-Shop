package com.apnishop.backend.repository;

import com.apnishop.backend.entity.SubCategory;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SubCategoryRepository extends JpaRepository<SubCategory, Long> {
    @Override
    @EntityGraph(attributePaths = {"mainCategory"})
    List<SubCategory> findAll();

    List<SubCategory> findByMainCategoryId(Long mainCategoryId);
}
