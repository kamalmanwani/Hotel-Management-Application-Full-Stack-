package com.kamal.HotelBackend.repository;



import com.kamal.HotelBackend.entity.Role;
import com.kamal.HotelBackend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    Optional<User> findByRole(Role role);

}

