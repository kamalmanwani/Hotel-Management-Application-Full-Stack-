import axios from 'axios';

const API_URL = 'http://localhost:8080/api/rooms';

export const getRooms = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getRoomsByCategory = async (category) => {
  const response = await axios.get(`${API_URL}/${category}`);
  return response.data;
};

export const addRoom = async (roomData, token) => {
  const response = await axios.post(`${API_URL}/add`, roomData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};