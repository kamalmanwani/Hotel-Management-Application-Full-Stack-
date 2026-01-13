import React, { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { getMyBookings } from '../../services/bookingService';
import '../../App.css';


const MyBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (user && token) {
      getMyBookings(token).then(setBookings).catch(console.error);
    }
  }, [user]);

  return (
    <div>
      <h3>My Bookings</h3>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <ul>
          {bookings.map((booking) => (
            <li key={booking.id} style={{ marginBottom: '1rem' }}>
              <p>Booking ID: {booking.id}</p>
              <p>Room Number: {booking.room.roomNumber}</p>
              <p>Room Type: {booking.room.category}</p>
              <p>Check In: {new Date(booking.checkIn).toLocaleDateString()}</p>
              <p>Check Out: {new Date(booking.checkOut).toLocaleDateString()}</p>
              <p>Total Price: ₹{booking.totalPrice}</p>
            </li>
          ))}
        </ul>
      )}
      <div style={{ textAlign: 'right', marginTop: '2rem' }}>
        <button className="book-btn" onClick={() => window.location.href = '/guest/rooms'}>
          Book Room
        </button>
      </div>
    </div>
  );
};
export default MyBookings;
