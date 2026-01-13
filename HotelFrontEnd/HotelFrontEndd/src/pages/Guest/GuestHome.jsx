import React from 'react';
import Navbar from '../../components/Common/Navbar';
import MyBookings from '../../components/Booking/MyBookings';
import { useAuth } from '../../hooks/useAuth';
import './GuestHome.css';

const GuestHome = () => {
  const { user } = useAuth();
  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        <h2>Welcome, {user?.username}</h2>
        <MyBookings />
      </main>
    </>
  );
};
export default GuestHome;
