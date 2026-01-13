import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getRooms, getRoomsByCategory } from '../services/roomService';
import RoomList from '../components/Room/RoomList';
import '../App.css';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const category = query.get('category');

  useEffect(() => {
    const fetchRooms = async () => {
      const data = category
        ? await getRoomsByCategory(category)
        : await getRooms();
      setRooms(data);
    };
    fetchRooms();
  }, [category]);

  return (
    <main style={{ padding: '2rem' }}>
      <h2>Our Rooms</h2>
      <RoomList rooms={rooms} />
    </main>
  );
};

export default Rooms;
