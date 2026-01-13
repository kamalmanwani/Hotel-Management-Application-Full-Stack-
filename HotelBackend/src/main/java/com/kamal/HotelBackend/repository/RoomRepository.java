package com.kamal.HotelBackend.repository;

import com.kamal.HotelBackend.entity.Room;
import com.kamal.HotelBackend.entity.RoomCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RoomRepository extends JpaRepository<Room, Long> {
    List<Room> findByCategory(RoomCategory category);
    List<Room> findByIsBookedFalse();
}
