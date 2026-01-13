package com.kamal.HotelBackend.service;


import com.kamal.HotelBackend.dto.BookingRequest;
import com.kamal.HotelBackend.entity.Booking;
import com.kamal.HotelBackend.entity.Room;
import com.kamal.HotelBackend.entity.User;
import com.kamal.HotelBackend.repository.BookingRepository;
import com.kamal.HotelBackend.repository.RoomRepository;
import com.kamal.HotelBackend.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class BookingService {
    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;
    private final UserRepository userRepository;
    public BookingService(BookingRepository bookingRepository, RoomRepository roomRepository, UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.roomRepository = roomRepository;
        this.userRepository = userRepository;
    }
    @Transactional
    public Booking bookRoom(BookingRequest request) {
        validateBooking(request);
        User user = userRepository.findByEmail(request.getUserEmail())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new IllegalArgumentException("Room not found"));
        if (room.isBooked()) throw new IllegalArgumentException("Room already booked");
        Booking booking = new Booking();
        booking.setUser(user);
        booking.setRoom(room);
        booking.setCheckIn(request.getCheckIn());
        booking.setCheckOut(request.getCheckOut());
        booking.setNumOfRooms(request.getNumOfRooms());
        booking.setNumOfDays(request.getNumOfDays());
        booking.setAadharNumber(request.getAadharNumber());
        booking.setTotalPrice(room.getPrice().multiply(BigDecimal.valueOf(request.getNumOfDays() * request.getNumOfRooms())));
        room.setBooked(true);
        roomRepository.save(room);
        return bookingRepository.save(booking);
    }
    public List<Booking> getUserBookings(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        return bookingRepository.findByUserId(user.getId());
    }
    private void validateBooking(BookingRequest request) {
        if (request.getNumOfRooms() > 3 || request.getNumOfDays() > 3)
            throw new IllegalArgumentException("Maximum 3 rooms/days allowed");
        if (!request.getAadharNumber().matches("\\d{8}"))
            throw new IllegalArgumentException("Aadhar must be 8 digits");
    }
}
