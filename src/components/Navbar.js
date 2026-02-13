import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <i className="fab fa-github"></i> GitExplore
        </div>
        <ul className={`nav-menu ${isOpen ? "active" : ""}`}>
          <li>
            <a href="#home" onClick={() => setIsOpen(false)}>
              Home
            </a>
          </li>
          <li>
            <a href="#features" onClick={() => setIsOpen(false)}>
              Features
            </a>
          </li>
          <li>
            <a href="#explorer" onClick={() => setIsOpen(false)}>
              Explorer
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => setIsOpen(false)}>
              Contact
            </a>
          </li>
        </ul>
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <i className="fas fa-bars"></i>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
