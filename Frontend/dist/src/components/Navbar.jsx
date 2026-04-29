import React, { useState } from "react";
import "../styles/Navbar.css";
import { Menu, X, Search } from "react-feather";
import logo from "../assets/images/logo.png";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <img src={logo} alt="logo" />
        <h1 className="title">DIDeccan India</h1>
      </div>

      {/* Hamburger */}
      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </div>

      {/* Nav Links */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>
          <NavLink 
            to="/" 
            end
            className={({ isActive }) => isActive ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink 
            to="/About"
            className={({ isActive }) => isActive ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>
        </li>

        <li>
          <NavLink 
            to="/Services"
            className={({ isActive }) => isActive ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Services
          </NavLink>
        </li>

        <li>
          <NavLink 
            to="/contact"
            className={({ isActive }) => isActive ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>
        </li>
      </ul>

      {/* Search */}
      <div className="nav-right">
        <div className="searchcon">
          <input type="text" placeholder="Search..." />
          <Search size={18} />
        </div>
      </div>

    </nav>
  );
}

export default Navbar;