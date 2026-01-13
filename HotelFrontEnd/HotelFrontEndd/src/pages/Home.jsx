import React from 'react';
import Footer from '../components/Common/Footer';
import './Home.css';

const Home = () => {
  return (
    <>
      <div className="home-container">
        <section className="hero-section">
          <h1>Stay With Us & Relax</h1>
        </section>

        <div className="availability-form">
          <div>
            <label>Check In</label>
            <input type="date" />
          </div>
          <div>
            <label>Check Out</label>
            <input type="date" />
          </div>
          <div>
            <label>Rooms</label>
            <input type="number" defaultValue="1" min="1" max="3" />
          </div>
          <div>
            <button>Check Availability</button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
