import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import { getBookings } from '../../services/bookingService';
import "../../App.css";

const ManagerBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Note: You need to add a getBookings function to bookingService.js
    // For now, we'll use a placeholder
    const fetchBookings = async () => {
      // Placeholder: Replace with actual API call
      // const data = await getBookings();
      // setBookings(data);
      setBookings([]);
    };
    fetchBookings();
  }, []);

  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h2>Current Bookings</h2>
        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Room Number</th>
                <th>Room Type</th>
                <th>Guest Name</th>
                <th>Check In</th>
                <th>Check Out</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>
                  <td>{booking.room.roomNumber}</td>
                  <td>{booking.room.category}</td>
                  <td>{booking.user.username}</td>
                  <td>{new Date(booking.checkIn).toLocaleDateString()}</td>
                  <td>{new Date(booking.checkOut).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>
    </>
  );
};
export default ManagerBookings;
