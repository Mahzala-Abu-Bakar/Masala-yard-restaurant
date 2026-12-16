import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          
          {/* Brand Info */}
          <div className="footer-col">
            <h2 className="footer-brand">MASALA YARD</h2>
            <p className="footer-tagline">
              Regional Indian cuisine, family-style. Portland, Oregon.
            </p>
          </div>

          {/* Navigate */}
          <div className="footer-col">
            <h3 className="footer-heading">Navigate</h3>
            <ul className="footer-nav-list">
              <li><a href="#menu">Menu</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#location">Location</a></li>
              <li><a href="#reserve">Reserve</a></li>
            </ul>
          </div>

          {/* Visit */}
          <div className="footer-col">
            <h3 className="footer-heading">Visit</h3>
            <div className="footer-visit">
              <p>
                214 Trestle Row<br />
                Portland, OR 97209
              </p>
              <p className="footer-phone">
                <a href="tel:5035550142">(503) 555-0142</a>
              </p>
            </div>
          </div>

          {/* Hours */}
          <div className="footer-col">
            <h3 className="footer-heading">Hours</h3>
            <ul className="footer-hours-list">
              <li>
                <span>Mon - Thu</span>
                <span>5 - 10 PM</span>
              </li>
              <li>
                <span>Fri - Sat</span>
                <span>5 - 11 PM</span>
              </li>
              <li>
                <span>Sunday</span>
                <span>4 - 9 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Dashed Divider & Copyright */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2024 MASALA YARD. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
