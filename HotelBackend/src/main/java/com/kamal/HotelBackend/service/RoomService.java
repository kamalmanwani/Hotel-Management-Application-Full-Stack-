package com.kamal.HotelBackend.service;


import com.kamal.HotelBackend.entity.Room;
import com.kamal.HotelBackend.entity.RoomCategory;
import com.kamal.HotelBackend.repository.RoomRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoomService {
    private final RoomRepository roomRepository;
    public RoomService(RoomRepository roomRepository) { this.roomRepository = roomRepository; }
    public List<Room> getRoomsByCategory(RoomCategory category) {
        return roomRepository.findByCategory(category);
    }
    public List<Room> getAvailableRooms() {
        return roomRepository.findByIsBookedFalse();
    }
    public Room addRoom(Room room) {
        return roomRepository.save(room);
    }
}