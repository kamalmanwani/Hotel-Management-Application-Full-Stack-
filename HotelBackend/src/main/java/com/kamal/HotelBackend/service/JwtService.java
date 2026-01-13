package com.kamal.HotelBackend.service;

import com.kamal.HotelBackend.util.JwtUtils;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

@Service
public class JwtService {
    private final JwtUtils jwtUtils;

    public JwtService(JwtUtils jwtUtils) {
        this.jwtUtils = jwtUtils;
    }

    public String extractUsername(String token) {
        return jwtUtils.extractUsername(token);
    }

    public boolean isTokenValid(String token, UserDetails userDetails) {
        return jwtUtils.isTokenValid(token, userDetails);
    }
}
