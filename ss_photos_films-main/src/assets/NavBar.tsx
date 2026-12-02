import React, { useState } from "react";
import "./ImageCarousel.css";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="container">
      <nav className="navbar">
        <div className="logo">SS Photography</div>

        {/* Hamburger Icon */}
        <div
          className={`hamburger ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation Links */}
        <ul className={`nav_links ${isOpen ? "open" : ""}`}>
          <li><a href="/">HOME</a></li>
          <li><a href="/gallery">GALLERIES</a></li>
          <li><a href="/about">ABOUT</a></li>
          <li><a href="/services">SERVICES</a></li>
          <li><a href="/contact">CONTACT</a></li>
          <li><a href="/getintouch">GET IN TOUCH</a></li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
