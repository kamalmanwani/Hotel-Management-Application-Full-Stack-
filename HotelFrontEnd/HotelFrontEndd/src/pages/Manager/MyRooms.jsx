import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import { getRooms } from '../../services/roomService';
import RoomList from '../../components/Room/RoomList';
import "../../App.css";
const MyRooms = () => {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    getRooms().then(setRooms).catch(console.error);
  }, []);

  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h2>My Rooms</h2>
        <RoomList rooms={rooms} />
      </main>
    </>
  );
};
export default MyRooms;
