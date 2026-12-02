package com.apnishop.backend.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Autowired
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .cors(cors -> cors.configure(http))
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                // Public authentication & static assets
                .requestMatchers("/auth/**", "/uploads/**", "/error").permitAll()
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // Public read-only storefront endpoints
                .requestMatchers(HttpMethod.GET,
                    "/product/**",
                    "/maincategory/**",
                    "/subcategory/**",
                    "/brand/**",
                    "/features/**",
                    "/faq/**",
                    "/testimonial/**",
                    "/setting/**",
                    "/reviews/**"
                ).permitAll()

                // Public visitor submissions
                .requestMatchers(HttpMethod.POST, "/contactus/**", "/newsletter/**").permitAll()

                // Authenticated customer & admin endpoints
                .requestMatchers(HttpMethod.POST, "/coupon/apply", "/reviews/**").authenticated()
                .requestMatchers("/cart/**", "/wishlist/**", "/checkout/**", "/payment/**").authenticated()
                .requestMatchers(HttpMethod.GET, "/user/{id}").authenticated()
                .requestMatchers(HttpMethod.PUT, "/user/{id}").authenticated()

                // Admin-only management endpoints
                .requestMatchers("/user/**").hasAnyRole("ADMIN", "SUPERADMIN")
                .requestMatchers("/coupon/**").hasAnyRole("ADMIN", "SUPERADMIN")
                .requestMatchers(HttpMethod.GET, "/contactus/**", "/newsletter/**").hasAnyRole("ADMIN", "SUPERADMIN")
                .requestMatchers(HttpMethod.PUT, "/newsletter/**").hasAnyRole("ADMIN", "SUPERADMIN")
                .requestMatchers(HttpMethod.DELETE, "/contactus/**", "/newsletter/**").hasAnyRole("ADMIN", "SUPERADMIN")
                .requestMatchers(HttpMethod.POST,
                    "/product/**", "/maincategory/**", "/subcategory/**", "/brand/**",
                    "/features/**", "/faq/**", "/testimonial/**", "/setting/**"
                ).hasAnyRole("ADMIN", "SUPERADMIN")
                .requestMatchers(HttpMethod.PUT,
                    "/product/**", "/maincategory/**", "/subcategory/**", "/brand/**",
                    "/features/**", "/faq/**", "/testimonial/**", "/setting/**"
                ).hasAnyRole("ADMIN", "SUPERADMIN")
                .requestMatchers(HttpMethod.DELETE,
                    "/product/**", "/maincategory/**", "/subcategory/**", "/brand/**",
                    "/features/**", "/faq/**", "/testimonial/**", "/setting/**"
                ).hasAnyRole("ADMIN", "SUPERADMIN")

                .anyRequest().authenticated()
            );

        http.addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authConfig) throws Exception {
        return authConfig.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
