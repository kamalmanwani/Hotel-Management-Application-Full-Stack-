import React from 'react';
import { Link } from 'react-router-dom';
import '../../App.css';


const RoomCard = ({ room }) => {
  return (
    <div className="room-card">
      <img src={`/assets/images/room-${room.category.toLowerCase()}.jpg`} alt={room.category} />
      <div className="room-card-content">
        <h3>{room.category} Room</h3>
        <p>Room Number: {room.roomNumber}</p>
        <p>Price: ₹{room.price} per night</p>
        <Link to={`/book/${room.roomNumber}`}>

          <button className="book-btn">Book Now</button>
        </Link>
      </div>
    </div>
  );
};
export default RoomCard;
