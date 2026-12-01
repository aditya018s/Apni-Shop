package com.apnishop.backend.service;

import com.apnishop.backend.entity.Setting;
import java.util.List;

public interface SettingService {
    List<Setting> getAll();
    Setting create(Setting setting);
    Setting update(Long id, Setting setting);
    void delete(Long id);
}
