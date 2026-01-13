import React from 'react';
import { Routes, Route } from 'react-router-dom'; // ✅ remove BrowserRouter here
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import GuestHome from './pages/Guest/GuestHome';
import GuestRooms from './pages/Guest/GuestRooms';
import ManagerHome from './pages/Manager/ManagerHome';
import AddRoom from './pages/Manager/AddRoom';
import MyRooms from './pages/Manager/MyRooms';
import ManagerBookings from './pages/Manager/ManagerBookings';
import LoginForm from './components/Auth/LoginForm';
import RegisterForm from './components/Auth/RegisterForm';
import Navbar from './components/Common/Navbar';


function App() {
  return (
      <>
      <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/rooms" element={<Rooms />} />
      <Route path="/guest" element={<GuestHome />} />
      <Route path="/guest/rooms" element={<GuestRooms />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/register" element={<RegisterForm />} />
      <Route path="/manager" element={<ManagerHome />} />
      <Route path="/manager/add-room" element={<AddRoom />} />
      <Route path="/manager/my-rooms" element={<MyRooms />} />
      <Route path="/manager/bookings" element={<ManagerBookings />} />
    </Routes>
    </>
  );
}

export default App;
