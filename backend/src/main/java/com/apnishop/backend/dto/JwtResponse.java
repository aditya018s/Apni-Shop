package com.apnishop.backend.dto;

import com.apnishop.backend.entity.User;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class JwtResponse {
    private int result = 1;
    private String token;
    private Long userid;
    private String name;
    private String email;
    private String role;
    private User user;

    public JwtResponse(String token, User user) {
        this.result = 1;
        this.token = token;
        this.user = user;
        if (user != null) {
            this.userid = user.getId();
            this.name = user.getName();
            this.email = user.getEmail();
            this.role = user.getRole();
        }
    }
}
