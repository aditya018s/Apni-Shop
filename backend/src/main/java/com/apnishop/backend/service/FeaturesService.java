package com.apnishop.backend.service;

import com.apnishop.backend.entity.Features;
import java.util.List;

public interface FeaturesService {
    List<Features> getAll();
    Features getById(Long id);
    Features create(Features features);
    Features update(Long id, Features features);
    void delete(Long id);
}
