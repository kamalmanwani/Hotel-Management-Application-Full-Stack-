import React from 'react';
import Navbar from '../../components/Common/Navbar';
import Rooms from '../Rooms';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';

const GuestRooms = () => {
  const { user } = useAuth();
  if (!user) {
    return <div>Please login to book rooms</div>;
  }
  return (
    <>
      <Navbar />
      <Rooms />
    </>
  );
};
export default GuestRooms;
