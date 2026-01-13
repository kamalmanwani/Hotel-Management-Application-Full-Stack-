import React from 'react';
import Navbar from '../../components/Common/Navbar';
import './ManagerHome.css';

const ManagerHome = () => {
  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          Logged in as <span style={{ color: '#d63031' }}>Manager</span>
        </h2>
        <p>Welcome to the Manager Dashboard</p>
      </main>
    </>
  );
};
export default ManagerHome;
