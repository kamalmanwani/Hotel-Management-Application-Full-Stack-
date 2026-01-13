package com.kamal.HotelBackend.controller;

import com.kamal.HotelBackend.entity.Room;
import com.kamal.HotelBackend.entity.RoomCategory;
import com.kamal.HotelBackend.service.RoomService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rooms")
public class RoomController {
    private final RoomService roomService;
    public RoomController(RoomService roomService) { this.roomService = roomService; }
    @GetMapping
    public List<Room> getAllRooms() {
        return roomService.getAvailableRooms();
    }
    @GetMapping("/{category}")
    public List<Room> getRoomsByCategory(@PathVariable RoomCategory category) {
        return roomService.getRoomsByCategory(category);
    }
    @PostMapping
    public Room addRoom(@RequestBody Room room) {
        return roomService.addRoom(room);
    }
}