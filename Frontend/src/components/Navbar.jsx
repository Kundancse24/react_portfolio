import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = ({ darkMode, setDarkMode }) => {
  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <header className="navbar">
      <NavLink to="/" className="logo">Kundan Kumar</NavLink>

      <nav>
        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/about">
            About Us
          </NavLink>
          <NavLink to="/contact">
            Contact
          </NavLink>
          <NavLink to="/submissions">
            Submissions
          </NavLink>
        </div>

        <button className="toggle-btn" onClick={toggleDarkMode}>
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
