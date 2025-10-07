package com.streamhub.controller;

import com.streamhub.dto.AuthRequest;
import com.streamhub.dto.AuthResponse;
import com.streamhub.dto.UserDto;
import com.streamhub.entity.User;
import com.streamhub.service.AuthService;
import com.streamhub.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {
    
    @Autowired
    private AuthService authService;
    
    @Autowired
    private UserService userService;
    
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody AuthRequest request) {
        try {
            User user = authService.register(request.getEmail(), request.getPassword(), request.getName());
            String token = authService.generateToken(user);
            
            AuthResponse response = new AuthResponse();
            response.setToken(token);
            response.setUser(UserDto.fromEntity(user));
            response.setMessage("User registered successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(AuthResponse.error("Registration failed: " + e.getMessage()));
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest request) {
        try {
            User user = authService.authenticate(request.getEmail(), request.getPassword());
            String token = authService.generateToken(user);
            
            AuthResponse response = new AuthResponse();
            response.setToken(token);
            response.setUser(UserDto.fromEntity(user));
            response.setMessage("Login successful");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(AuthResponse.error("Login failed: " + e.getMessage()));
        }
    }
    
    @GetMapping("/me")
    public ResponseEntity<UserDto> getCurrentUser(@RequestHeader("Authorization") String token) {
        try {
            User user = authService.getUserFromToken(token);
            return ResponseEntity.ok(UserDto.fromEntity(user));
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}

