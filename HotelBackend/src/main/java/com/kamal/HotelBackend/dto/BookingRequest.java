package com.kamal.HotelBackend.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class BookingRequest {
    private Long roomId;
    private String userEmail;
    private LocalDate checkIn;
    private LocalDate checkOut;
    private int numOfRooms;
    private int numOfDays;
    private String aadharNumber;
}
