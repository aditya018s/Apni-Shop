package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.Features;
import com.apnishop.backend.repository.FeaturesRepository;
import com.apnishop.backend.service.FeaturesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FeaturesServiceImpl implements FeaturesService {

    @Autowired
    private FeaturesRepository repo;

    @Override
    public List<Features> getAll() {
        return repo.findAll();
    }

    @Override
    public Features getById(Long id) {
        return repo.findById(id).orElse(null);
    }

    @Override
    public Features create(Features features) {
        return repo.save(features);
    }

    @Override
    public Features update(Long id, Features features) {
        Features f = repo.findById(id).orElse(new Features());
        f.setId(id);
        if (features.getTitle() != null) f.setTitle(features.getTitle());
        if (features.getDescription() != null) f.setDescription(features.getDescription());
        if (features.getStatus() != null) f.setStatus(features.getStatus());
        if (features.getPic() != null) f.setPic(features.getPic());
        return repo.save(f);
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }
}
