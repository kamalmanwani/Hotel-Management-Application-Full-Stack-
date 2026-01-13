# Hotel Management Application

A full-stack **Hotel Management Application** with a **Spring Boot backend** and a **React frontend**, designed to manage hotel rooms, availability, bookings, and user reservations with role-based access.

---

## Project Overview

The application provides two main user roles:

- **Manager (Admin)** – manages rooms, availability, and bookings
- **User (Customer)** – searches and books rooms based on preferences

The backend exposes secure REST APIs, while the frontend provides an interactive user interface for hotel booking operations.

---

## Architecture Overview

The project follows a **frontend–backend separated architecture**:

React Frontend
↓ (REST APIs)
Spring Boot Backend
↓
PostgreSQL Database

- Frontend handles UI and user interactions
- Backend manages business logic, security, and persistence
- Database stores room, booking, and user data

---

## Technology Stack

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- PostgreSQL
- REST APIs

### Frontend
- React
- JavaScript
- HTML / CSS

---

## Application Features

### Manager (Admin) Features
- View all rooms with availability and status
- Add new rooms to the system
- View all bookings
- Manage room details (type, price, availability)

### User Features
- View available rooms
- Filter rooms by type:
  - Deluxe
  - Luxury
  - Executive
- Book rooms based on availability
- Select stay duration (e.g., 1–2 nights)
- View booking details

---

## Backend Setup (Spring Boot – Windows)

### Prerequisites
- Java 8 or higher
- Maven (or use the provided Maven Wrapper)
- PostgreSQL

---

### Database Setup

Create the database (example):

```sql
CREATE DATABASE hotel_db;
```

Update `src/main/resources/application.properties` in the backend:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/hotel_db
spring.datasource.username=postgres
spring.datasource.password=postgres

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

### Run Backend

Navigate to the backend directory and run the app:

```bat
cd HotelBackend
mvn spring-boot:run
```

(Or on Windows with the Maven wrapper:)

```bat
cd HotelBackend
mvnw.cmd spring-boot:run
```

Backend runs on:

```
http://localhost:8080
```

---

## Frontend Setup (React – Windows)

### Prerequisites
- Node.js
- npm

### Install Dependencies

```bat
cd HotelFrontEnd
npm install
```

### Run Frontend

```bat
npm start
```

Frontend runs on:

```
http://localhost:5173
```

---

## Security Overview

- Backend uses Spring Security
- Role-based access control (Manager vs User)
- Manager endpoints are secured and restricted to admin users
- User endpoints require authentication
- Authentication and authorization occur at the API level

---

## API Overview (Sample Endpoints)

### Room APIs

```bash
GET    /api/rooms
POST   /api/rooms        (Manager only)
```

### Booking APIs

```bash
POST   /api/bookings
GET    /api/bookings
```

---

## Key Highlights

- Full-stack application with React frontend and Spring Boot backend 
- Role-based access using Spring Security 
- Clean separation of frontend and backend 
- PostgreSQL-backed persistent storage 
- RESTful API design
- Suitable for real-world hotel booking workflows 

---

