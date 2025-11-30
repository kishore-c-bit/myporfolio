import { Link } from "react-router-dom";
import React from "react";
import "./nav.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">MySite</h2>
      <ul className="nav-links">

        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/resume">Resume</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

    </nav>
  );
};

export default Navbar;
