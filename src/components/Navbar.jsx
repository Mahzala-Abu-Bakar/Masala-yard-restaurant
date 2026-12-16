import React from 'react';

export const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="main-heading">MASALA YARD</div>

     
      <input type="checkbox" id="menu-toggle" className="menu-toggle" />

      <div className="nav-links">
        <ul>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#location">Location</a></li>
          <li><a href="#reserve">Reserve</a></li>
        </ul>
      </div>

      <div className="nav-actions">
        <div className="nav-button">
          <a href="#reserve">
            <button type="button">RESERVE A TABLE</button>
          </a>
        </div>

        {/* hamburger button */}
        <label htmlFor="menu-toggle" className="hamburger-btn">
          <span></span>
          <span></span>
          <span></span>
        </label>
      </div>
    </nav>
  );
};
