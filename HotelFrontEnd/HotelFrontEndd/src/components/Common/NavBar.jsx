import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const isLoggedIn = !!localStorage.getItem('token');
  const role = localStorage.getItem('role') || 'GUEST';

  return (
    <nav className="navbar">
      <div className="logo">RedPlanet</div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : 'inactive'}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/rooms" className={({ isActive }) => isActive ? 'active' : 'inactive'}>
            Rooms
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : 'inactive'}>
            Contact
          </NavLink>
        </li>

        {!isLoggedIn ? (
          <>
            <li className="dropdown-container">
              <span>Register</span>
              <ul className="dropdown">
                <li><NavLink to="/register?role=GUEST">Guest</NavLink></li>
                <li><NavLink to="/register?role=MANAGER">Manager</NavLink></li>
              </ul>
            </li>

            <li className="dropdown-container">
              <span>Login</span>
              <ul className="dropdown">
                <li><NavLink to="/login?role=GUEST">Guest</NavLink></li>
                <li><NavLink to="/login?role=MANAGER">Manager</NavLink></li>
              </ul>
            </li>
          </>
        ) : (
          <>
            <li>
              <span className="inactive">{role}</span>
            </li>
            <li>
              <span className="inactive" onClick={handleLogout} style={{ cursor: 'pointer' }}>
                Logout
              </span>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
