package com.apnishop.backend.service.impl;

import com.apnishop.backend.entity.Setting;
import com.apnishop.backend.repository.SettingRepository;
import com.apnishop.backend.service.SettingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SettingServiceImpl implements SettingService {

    @Autowired
    private SettingRepository repo;

    @Override
    @Cacheable("settings")
    public List<Setting> getAll() {
        return repo.findAll();
    }

    @Override
    @CacheEvict(value = "settings", allEntries = true)
    public Setting create(Setting setting) {
        return repo.save(setting);
    }

    @Override
    @CacheEvict(value = "settings", allEntries = true)
    public Setting update(Long id, Setting setting) {
        setting.setId(id);
        return repo.save(setting);
    }

    @Override
    @CacheEvict(value = "settings", allEntries = true)
    public void delete(Long id) {
        repo.deleteById(id);
    }
}
