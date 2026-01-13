package com.kamal.HotelBackend.entity;


import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Entity
@Data
public class Room {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String roomNumber;
    @Enumerated(EnumType.STRING)
    private RoomCategory category;
    private BigDecimal price;
    private boolean isBooked;
    // Constructors, getters, setters via Lombok
}

