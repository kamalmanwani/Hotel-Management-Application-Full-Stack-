import React, { useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import { addRoom } from '../../services/roomService';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import '../../App.css';


const AddRoom = () => {
  const [category, setCategory] = useState('DELUXE');
  const [price, setPrice] = useState('');
  const [roomCount, setRoomCount] = useState(1);
  const [roomNumber, setRoomNumber] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const room = { category, price, roomCount, roomNumber };
      await addRoom(room);
      toast.success('Room added successfully');
      navigate('/manager/my-rooms');
    } catch (err) {
      toast.error('Failed to add room');
    }
  };

  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <div className="form-container">
          <h2>Add Room</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Room Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="DELUXE">Deluxe</option>
                <option value="EXECUTIVE">Executive</option>
                <option value="ROYAL">Royal</option>
              </select>
            </div>
            <div className="form-group">
              <label>Room Number</label>
              <input
                type="text"
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Price</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Number of Rooms (Max 5 per category)</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setRoomCount(Math.max(1, roomCount - 1))}
                >
                  -
                </button>
                <span>{roomCount}</span>
                <button
                  type="button"
                  onClick={() => setRoomCount(Math.min(5, roomCount + 1))}
                >
                  +
                </button>
              </div>
            </div>
            <button type="submit" className="submit-btn">
              Add Room
            </button>
          </form>
        </div>
      </main>
    </>
  );
};
export default AddRoom;
