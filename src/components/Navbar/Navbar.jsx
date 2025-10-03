import React, { useState } from "react";
import { Link } from "react-router-dom";
import '../Navbar/Navbar.css';

export default function Navbar() {
const [isOpen, setIsOpen] = useState(false);

return (
    <nav className="navbar">

    <Link to="/" className="site-title-link">
        <h1 className="site-title">
            {/* <img src="/logo.png" alt="logo" className="logo-icon" /> */}
            Clubly
        </h1>
    </Link>

    <button
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
    >
        {isOpen ? "✖" : "☰"}
    </button>

    <ul className={`navbar-links ${isOpen ? "open" : ""}`}>
        <li>
            <Link to="/" onClick={() => setIsOpen(false)}>
            Home
            </Link>
        </li>
        <li>
            <Link to="/activities" onClick={() => setIsOpen(false)}>
            Activities
            </Link>
        </li>
        <li>
            <Link to="/facilities" onClick={() => setIsOpen(false)}>
            Facilities
            </Link>
        </li>
        <li>
            <Link to="/trainers" onClick={() => setIsOpen(false)}>
            Trainers
            </Link>
        </li>
        <li>
            <Link to="/membership" onClick={() => setIsOpen(false)}>
            Membership
            </Link>
        </li>
        <li>
            <Link to="/about" onClick={() => setIsOpen(false)}>
            About Us
            </Link>
        </li>
        <li>
            <Link to="/contact" onClick={() => setIsOpen(false)}>
            Contact Us
            </Link>
        </li>
        <li className="signup-mobile">
          <Link to="/signup" onClick={() => setIsOpen(false)}>Sign Up</Link>
        </li>
        
    </ul>
    <div className="signup-button">
        <Link to="/signup" onClick={() => setIsOpen(false)}>Sign Up</Link>
    </div>
    </nav>
);
}
