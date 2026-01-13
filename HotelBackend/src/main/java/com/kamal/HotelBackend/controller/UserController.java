package com.kamal.HotelBackend.controller;

import com.kamal.HotelBackend.entity.User;
import com.kamal.HotelBackend.service.UserService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;
    public UserController(UserService userService) {
        this.userService = userService;
    }
    @GetMapping("/me")
    public User getCurrentUser(Authentication authentication) {
        return userService.findUserByUsername(authentication.getName());    }
}
