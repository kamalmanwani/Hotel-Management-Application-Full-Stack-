package com.kamal.HotelBackend.controller;

import com.kamal.HotelBackend.dto.BookingRequest;
import com.kamal.HotelBackend.entity.Booking;
import com.kamal.HotelBackend.service.BookingService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingService bookingService;
    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }
    @PostMapping
    public ResponseEntity<?> bookRoom(@RequestBody BookingRequest request) {
        try {
            Booking booking = bookingService.bookRoom(request);
            return ResponseEntity.ok(booking);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    @GetMapping("/my")
    public List<Booking> getMyBookings(Authentication authentication) {
        String username = authentication.getName();
        return bookingService.getUserBookings(username);
    }
}