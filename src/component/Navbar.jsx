// src/component/Navbar.jsx
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { signOut } from 'firebase/auth'; 
import { auth } from "../firebase/firebase"; 
import { useAuth } from "../firebase/useAuth"; 
import Logo from '../assets/WanderLogo.png';
import '../component/navbar1.css';

function Navbar() {
  const [navibarOpen, setnavibarOpen] = useState(false);
  const { user } = useAuth();

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <NavLink to="/" onClick={() => setnavibarOpen(false)}>
          <img src={Logo} alt="Wander Notes Logo" />
        </NavLink>
      </div>

      <div
        className={`ham-menu ${navibarOpen ? 'open' : ''}`}
        onClick={() => setnavibarOpen(!navibarOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className={`navitem ${navibarOpen ? 'open' : ''}`}>
        <NavLink to="/about" onClick={() => setnavibarOpen(false)}>About</NavLink>
        <NavLink to="/blog" onClick={() => setnavibarOpen(false)}>Blog</NavLink>
        <NavLink to="/desti" onClick={() => setnavibarOpen(false)}>Destination</NavLink>
        <NavLink to="/food" onClick={() => setnavibarOpen(false)}>Foodie</NavLink>

       
        {user ? (
          <>
            <NavLink to="/dashboard" onClick={() => setnavibarOpen(false)}>Dashboard</NavLink>
            <span className="user-email">{user.firstName || user.displayName}</span>
            {user.photoURL && (
              <img src={user.photoURL} alt="Profile" className="user-photo" />
            )}
            <button onClick={handleLogout} className="logout-btn">Logout</button>
             </>
            ) : (
            <NavLink to="/login" onClick={() => setnavibarOpen(false)}>Login</NavLink>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
