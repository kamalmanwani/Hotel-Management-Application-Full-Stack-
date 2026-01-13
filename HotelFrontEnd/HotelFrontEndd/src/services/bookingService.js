import axios from 'axios';

const API_URL = 'http://localhost:8080/api/bookings';

export const bookRoom = async (bookingData, token) => {
  const response = await axios.post(API_URL, bookingData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const getMyBookings = async (token) => {
  const response = await axios.get(`${API_URL}/my`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const getBookings = async (token) => {
  const response = await axios.get(`${API_URL}/all`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};